import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  SafeAreaView, Platform, StatusBar, TextInput, Alert, 
  ActivityIndicator, Image, Dimensions 
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// COMPONENTE FOOTER
const Footer = () => (
  <View style={styles.footer}>
    <Text style={styles.footerText}>© 2026 - Desenvolvido por Matheus</Text>
  </View>
);

export default function App() {
  const [cidades, setCidades] = useState([]);
  const [inputCidade, setInputCidade] = useState('');
  const [loading, setLoading] = useState(false);
  const [telaAtual, setTelaAtual] = useState('home'); 
  const [cidadeSelecionada, setCidadeSelecionada] = useState(null);

  useEffect(() => {
    buscarCidadeEspecifica('Matão,BR');
  }, []);

  const buscarCidadeEspecifica = async (nomeDaCidade) => {
    setLoading(true);

    try {
      const API_KEY = 'f8004619707465dec449caadc59c5d36'; 
      const URL = `https://api.openweathermap.org/data/2.5/weather?q=${nomeDaCidade}&units=metric&lang=pt_br&appid=${API_KEY}`;

      const response = await fetch(URL);
      const data = await response.json();

      if (data.cod === '404') {
        Alert.alert('Erro', 'Cidade não encontrada.');
        setLoading(false);
        return;
      }

      const novaCidade = {
        id: data.id.toString(),
        nome: data.name,
        temp: Math.round(data.main.temp),
        condicao: data.weather[0].description,
        icone: `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`,
        sensacao: Math.round(data.main.feels_like),
        umidade: data.main.humidity,
        vento: data.wind.speed,
        pressao: data.main.pressure,
        visibilidade: data.visibility / 1000,
        nascerSol: formatarHora(data.sys.sunrise),
        porSol: formatarHora(data.sys.sunset),
      };

      setCidades(prev => {
        const existe = prev.some(c => c.id === novaCidade.id);
        if (existe) return prev;
        return [novaCidade, ...prev];
      });
      
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Falha na conexão com o servidor de clima.');
    } finally {
      setLoading(false);
    }
  };

  const lidarComBuscaManual = () => {
    if (inputCidade.trim() === '') return;
    buscarCidadeEspecifica(inputCidade);
    setInputCidade(''); 
  };

  // NOVA FUNÇÃO: Remover cidade da lista
  const removerCidade = (id) => {
    setCidades(prevCidades => prevCidades.filter(cidade => cidade.id !== id));
  };

  const formatarHora = (unix) => {
    const date = new Date(unix * 1000);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  const InfoBox = ({ icon, label, value }) => (
    <View style={styles.infoBox}>
      <MaterialCommunityIcons name={icon} size={24} color="#A5C9FF" />
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F7F6' }}>
      <StatusBar barStyle="light-content" backgroundColor="#005C97" />
      
      {telaAtual === 'home' ? (
        
        // ================= TELA HOME =================
        <View style={{ flex: 1 }}>
          <View style={styles.navbar}>
            <Text style={styles.navTitle}>ClimaApp</Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input}
              placeholder="Buscar outra cidade..."
              value={inputCidade}
              onChangeText={setInputCidade}
              onSubmitEditing={lidarComBuscaManual}
              blurOnSubmit={false} 
            />
            <TouchableOpacity style={styles.searchButton} onPress={lidarComBuscaManual}>
              {loading ? <ActivityIndicator color="#FFF" /> : <MaterialCommunityIcons name="magnify" size={24} color="#FFF" />}
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.content}>
            {cidades.map((cidade) => (
              <TouchableOpacity 
                key={cidade.id} 
                style={styles.card} 
                activeOpacity={0.7}
                onPress={() => {
                  setCidadeSelecionada(cidade);
                  setTelaAtual('detalhes');
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.cityName}>{cidade.nome}</Text>
                  <Text style={styles.cityCond}>{cidade.condicao}</Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.cityTemp}>{cidade.temp}°C</Text>
                  <Image source={{ uri: cidade.icone }} style={{ width: 40, height: 40 }} />
                  
                  {/* BOTÃO DE REMOVER INSERIDO AQUI */}
                  <TouchableOpacity 
                    style={styles.deleteButton} 
                    onPress={() => removerCidade(cidade.id)}
                  >
                    <MaterialCommunityIcons name="trash-can-outline" size={24} color="#E74C3C" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
            {loading && cidades.length === 0 && (
              <ActivityIndicator size="large" color="#005C97" style={{ marginTop: 20 }} />
            )}
          </ScrollView>

          <Footer />
        </View>

      ) : (

        // ================= TELA DETALHES =================
        <View style={styles.detailsContainer}>
          <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.detailsHeader}>
              <TouchableOpacity 
                style={styles.backButton} 
                onPress={() => setTelaAtual('home')}
              >
                <MaterialCommunityIcons name="arrow-left" size={32} color="#FFF" />
              </TouchableOpacity>
              
              <Text style={styles.detailsHeaderTitle}>Detalhes do Clima</Text>
              
              <View style={styles.backButton}>
                 <MaterialCommunityIcons name="cog" size={32} color="transparent" />
              </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.detailsMainInfo}>
                <Image source={{ uri: cidadeSelecionada.icone }} style={styles.bigIcon} />
                <Text style={styles.bigCityName}>{cidadeSelecionada.nome}</Text>
                <Text style={styles.bigTemp}>{cidadeSelecionada.temp}°C</Text>
                <Text style={styles.bigCond}>{cidadeSelecionada.condicao.toUpperCase()}</Text>
              </View>

              <View style={styles.grid}>
                <InfoBox icon="thermometer" label="Sensação" value={`${cidadeSelecionada.sensacao}°C`} />
                <InfoBox icon="water-percent" label="Umidade" value={`${cidadeSelecionada.umidade}%`} />
                <InfoBox icon="weather-windy" label="Vento" value={`${cidadeSelecionada.vento} m/s`} />
                <InfoBox icon="gauge" label="Pressão" value={`${cidadeSelecionada.pressao} hPa`} />
                <InfoBox icon="eye" label="Visibilidade" value={`${cidadeSelecionada.visibilidade} km`} />
                <InfoBox icon="weather-sunset-up" label="Nascer do sol" value={cidadeSelecionada.nascerSol} />
                <InfoBox icon="weather-sunset-down" label="Pôr do sol" value={cidadeSelecionada.porSol} />
              </View>
            </ScrollView>
          </SafeAreaView>
        </View>
      )}
    </View>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  navbar: { height: 80, backgroundColor: '#005C97', justifyContent: 'center', alignItems: 'center', paddingTop: Platform.OS === 'android' ? 20 : 0 },
  navTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  inputContainer: { flexDirection: 'row', padding: 15, backgroundColor: '#FFF' },
  input: { flex: 1, height: 45, backgroundColor: '#F0F3F4', borderRadius: 8, paddingHorizontal: 15 },
  searchButton: { backgroundColor: '#005C97', padding: 10, borderRadius: 8, marginLeft: 10, justifyContent: 'center' },
  content: { padding: 15 },
  card: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#FFF', padding: 20, borderRadius: 15, marginBottom: 12,
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5
  },
  cityName: { fontSize: 18, fontWeight: 'bold' },
  cityCond: { color: '#7F8C8D', textTransform: 'capitalize' },
  cityTemp: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  
  // Novo estilo do botão de remover
  deleteButton: {
    padding: 5,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  footer: { 
    height: 50, 
    backgroundColor: '#004AAD', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  footerText: { 
    color: '#A5C9FF', 
    fontSize: 14 
  },

  detailsContainer: { flex: 1, backgroundColor: '#004AAD' }, 
  detailsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 15 },
  backButton: { padding: 10 },
  detailsHeaderTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  detailsMainInfo: { alignItems: 'center', marginVertical: 20 },
  bigIcon: { width: 150, height: 150 },
  bigCityName: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  bigTemp: { color: '#FFF', fontSize: 60, fontWeight: 'bold' },
  bigCond: { color: '#A5C9FF', fontSize: 16, letterSpacing: 2 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 15, marginTop: 10 },
  infoBox: { width: width * 0.44, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, padding: 15, marginBottom: 15, alignItems: 'center' },
  infoLabel: { color: '#A5C9FF', fontSize: 12, marginTop: 5 },
  infoValue: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});