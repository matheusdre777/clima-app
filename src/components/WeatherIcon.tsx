import React from 'react';
import { Feather } from '@expo/vector-icons';

interface WeatherIconProps {
  iconCode: string;
  size?: number;
  color?: string;
}

// Mapeia o código do ícone da API para ícones do Feather
export const WeatherIcon: React.FC<WeatherIconProps> = ({ iconCode, size = 48, color = '#fff' }) => {
  let iconName: keyof typeof Feather.glyphMap = 'help-circle';

  if (iconCode.includes('01')) iconName = 'sun';
  else if (iconCode.includes('02')) iconName = 'cloud';
  else if (iconCode.includes('03') || iconCode.includes('04')) iconName = 'cloud';
  else if (iconCode.includes('09') || iconCode.includes('10')) iconName = 'cloud-rain';
  else if (iconCode.includes('11')) iconName = 'cloud-lightning';
  else if (iconCode.includes('13')) iconName = 'cloud-snow';
  else if (iconCode.includes('50')) iconName = 'wind';

  return <Feather name={iconName} size={size} color={color} />;
};