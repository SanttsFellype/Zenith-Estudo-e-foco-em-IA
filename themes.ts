
import { ThemeOption } from './types';

export const themes: ThemeOption[] = [
  // 1. Alvorada no Lago
  {
    id: 'lake-sunrise',
    name: 'Alvorada no Lago',
    imageUrl: 'https://images.pexels.com/photos/36717/amazing-animal-beautiful-beautifull.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '239, 108, 0', // orange-700
      secondary: '100, 116, 139', // slate-500
      accent: '251, 146, 60', // orange-400
      success: '52, 211, 153', // emerald-400
      danger: '248, 113, 113', // red-400
      neutral: '148, 163, 184', // slate-400
      textPrimary: '30, 41, 59', // slate-800
      textSecondary: '71, 85, 105', // slate-600
      textOnPrimary: '255, 255, 255',
      cardBg: '248, 250, 252', // slate-50
      cardBgOpacity: 0.75,
      game1: '251, 146, 60', // orange-400
      game2: '96, 165, 250', // blue-400
    },
    darkPalette: {
      primary: '251, 146, 60', // orange-400
      secondary: '100, 116, 139', // slate-500
      accent: '251, 191, 36', // amber-400
      success: '52, 211, 153', // emerald-400
      danger: '248, 113, 113', // red-400
      neutral: '100, 116, 139', // slate-500
      textPrimary: '248, 250, 252', // slate-50
      textSecondary: '148, 163, 184', // slate-400
      textOnPrimary: '255, 255, 255',
      cardBg: '30, 41, 59', // slate-800
      cardBgOpacity: 0.8,
      game1: '251, 146, 60', // orange-400
      game2: '96, 165, 250', // blue-400
    },
  },
  // 2. Vale Verdejante
  {
    id: 'verdant-valley',
    name: 'Vale Verdejante',
    imageUrl: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '22, 163, 74', // emerald-600
      secondary: '120, 113, 108', // stone-500
      accent: '202, 138, 4', // yellow-600
      success: '34, 197, 94', // green-500
      danger: '220, 38, 38', // red-600
      neutral: '87, 83, 78', // stone-600
      textPrimary: '28, 25, 23', // stone-900
      textSecondary: '68, 64, 60', // stone-700
      textOnPrimary: '255, 255, 255',
      cardBg: '245, 245, 244', // stone-100
      cardBgOpacity: 0.75,
      game1: '202, 138, 4', // yellow-600
      game2: '21, 128, 61', // green-700
    },
    darkPalette: {
      primary: '34, 197, 94', // green-500
      secondary: '120, 113, 108', // stone-500
      accent: '234, 179, 8', // yellow-500
      success: '74, 222, 128', // green-400
      danger: '239, 68, 68', // red-500
      neutral: '168, 162, 158', // stone-400
      textPrimary: '250, 250, 249', // stone-50
      textSecondary: '168, 162, 158', // stone-400
      textOnPrimary: '255, 255, 255',
      cardBg: '28, 25, 23', // stone-900
      cardBgOpacity: 0.8,
      game1: '202, 138, 4', // yellow-600
      game2: '21, 128, 61', // green-700
    },
  },
  // 3. Pôr do Sol no Cânion
  {
    id: 'canyon-sunset',
    name: 'Pôr do Sol no Cânion',
    imageUrl: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '234, 88, 12', // orange-600
      secondary: '14, 116, 144', // cyan-700
      accent: '125, 211, 252', // sky-300
      success: '34, 197, 94', // green-500
      danger: '239, 68, 68', // red-500
      neutral: '113, 113, 122', // zinc-500
      textPrimary: '24, 24, 27', // zinc-900
      textSecondary: '82, 82, 91', // zinc-600
      textOnPrimary: '255, 255, 255',
      cardBg: '250, 250, 250', // zinc-50
      cardBgOpacity: 0.75,
      game1: '249, 115, 22', // orange-500
      game2: '14, 116, 144', // cyan-700
    },
     darkPalette: {
      primary: '249, 115, 22', // orange-500
      secondary: '22, 163, 74', // emerald-600
      accent: '125, 211, 252', // sky-300
      success: '74, 222, 128', // green-400
      danger: '248, 113, 113', // red-400
      neutral: '113, 113, 122', // zinc-500
      textPrimary: '250, 250, 250', // zinc-50
      textSecondary: '161, 161, 170', // zinc-400
      textOnPrimary: '255, 255, 255',
      cardBg: '24, 24, 27', // zinc-900
      cardBgOpacity: 0.8,
      game1: '249, 115, 22', // orange-500
      game2: '14, 116, 144', // cyan-700
    },
  },
  // 4. Caminho de Inverno
  {
    id: 'winter-path',
    name: 'Caminho de Inverno',
    imageUrl: 'https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '59, 130, 246', // blue-500
      secondary: '156, 163, 175', // gray-400
      accent: '234, 179, 8', // yellow-500
      success: '132, 204, 22', // lime-500
      danger: '244, 63, 94', // rose-500
      neutral: '107, 114, 128', // gray-500
      textPrimary: '17, 24, 39', // gray-900
      textSecondary: '55, 65, 81', // gray-700
      textOnPrimary: '255, 255, 255',
      cardBg: '229, 231, 235', // gray-200
      cardBgOpacity: 0.75,
      game1: '234, 179, 8', // yellow-500
      game2: '59, 130, 246', // blue-500
    },
    darkPalette: {
      primary: '96, 165, 250', // blue-400
      secondary: '107, 114, 128', // gray-500
      accent: '250, 204, 21', // yellow-400
      success: '132, 204, 22', // lime-500
      danger: '244, 63, 94', // rose-500
      neutral: '156, 163, 175', // gray-400
      textPrimary: '243, 244, 246', // gray-100
      textSecondary: '156, 163, 175', // gray-400
      textOnPrimary: '255, 255, 255',
      cardBg: '31, 41, 55', // gray-800
      cardBgOpacity: 0.8,
      game1: '234, 179, 8', // yellow-500
      game2: '59, 130, 246', // blue-500
    },
  },
   // 5. Flores de Cerejeira
  {
    id: 'cherry-blossoms',
    name: 'Flores de Cerejeira',
    imageUrl: 'https://images.pexels.com/photos/1486974/pexels-photo-1486974.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '236, 72, 153', // pink-500
      secondary: '161, 161, 170', // zinc-400
      accent: '132, 204, 22', // lime-500
      success: '22, 163, 74', // green-600
      danger: '239, 68, 68', // red-500
      neutral: '120, 113, 108', // stone-500
      textPrimary: '28, 25, 23', // stone-900
      textSecondary: '87, 83, 78', // stone-600
      textOnPrimary: '255, 255, 255',
      cardBg: '245, 245, 244', // stone-100
      cardBgOpacity: 0.75,
      game1: '249, 115, 22', // orange-500
      game2: '236, 72, 153', // pink-500
    },
    darkPalette: {
      primary: '244, 114, 182', // pink-400
      secondary: '113, 113, 122', // zinc-500
      accent: '163, 230, 53', // lime-400
      success: '34, 197, 94', // green-500
      danger: '244, 63, 94', // rose-500
      neutral: '120, 113, 108', // stone-500
      textPrimary: '250, 250, 249', // stone-50
      textSecondary: '168, 162, 158', // stone-400
      textOnPrimary: '255, 255, 255',
      cardBg: '28, 25, 23', // stone-900
      cardBgOpacity: 0.8,
      game1: '249, 115, 22', // orange-500
      game2: '236, 72, 153', // pink-500
    },
  },
  // 6. Praia Tropical
  {
    id: 'tropical-beach',
    name: 'Praia Tropical',
    imageUrl: 'https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '6, 182, 212', // cyan-500
      secondary: '250, 204, 21', // yellow-400
      accent: '244, 114, 182', // pink-400
      success: '21, 128, 61', // green-700
      danger: '185, 28, 28', // red-700
      neutral: '120, 113, 108', // stone-500
      textPrimary: '28, 25, 23', // stone-900
      textSecondary: '87, 83, 78', // stone-600
      textOnPrimary: '255, 255, 255',
      cardBg: '254, 252, 251', // rose-50
      cardBgOpacity: 0.75,
      game1: '250, 204, 21', // yellow-400
      game2: '6, 182, 212', // cyan-500
    },
    darkPalette: {
      primary: '34, 211, 238', // cyan-400
      secondary: '250, 204, 21', // yellow-400
      accent: '244, 114, 182', // pink-400
      success: '22, 163, 74', // green-600
      danger: '220, 38, 38', // red-600
      neutral: '120, 113, 108', // stone-500
      textPrimary: '250, 250, 249', // stone-50
      textSecondary: '168, 162, 158', // stone-400
      textOnPrimary: '17, 24, 39', // gray-900
      cardBg: '28, 25, 23', // stone-900
      cardBgOpacity: 0.8,
      game1: '250, 204, 21', // yellow-400
      game2: '6, 182, 212', // cyan-500
    },
  },
  // 7. Vista do Cânion
  {
    id: 'canyon-view',
    name: 'Vista do Cânion',
    imageUrl: 'https://images.pexels.com/photos/33041/antelope-canyon-lower-canyon-arizona.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '194, 65, 12', // orange-800
      secondary: '124, 58, 237', // violet-600
      accent: '14, 165, 233', // sky-600
      success: '16, 185, 129', // emerald-500
      danger: '239, 68, 68', // red-500
      neutral: '107, 114, 128', // gray-500
      textPrimary: '17, 24, 39', // gray-900
      textSecondary: '55, 65, 81', // gray-700
      textOnPrimary: '255, 255, 255',
      cardBg: '249, 250, 251', // gray-50
      cardBgOpacity: 0.75,
      game1: '245, 158, 11', // amber-500
      game2: '14, 165, 233', // sky-600
    },
    darkPalette: {
      primary: '234, 88, 12', // orange-600
      secondary: '139, 92, 246', // violet-500
      accent: '56, 189, 248', // sky-400
      success: '16, 185, 129', // emerald-500
      danger: '244, 63, 94', // rose-500
      neutral: '107, 114, 128', // gray-500
      textPrimary: '243, 244, 246', // gray-100
      textSecondary: '156, 163, 175', // gray-400
      textOnPrimary: '255, 255, 255',
      cardBg: '31, 41, 55', // gray-800
      cardBgOpacity: 0.8,
      game1: '245, 158, 11', // amber-500
      game2: '14, 165, 233', // sky-600
    },
  },
  // 8. Campo de Lavanda
  {
    id: 'lavender-field',
    name: 'Campo de Lavanda',
    imageUrl: 'https://images.pexels.com/photos/131723/pexels-photo-131723.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '124, 58, 237', // violet-600
      secondary: '217, 70, 239', // fuchsia-500
      accent: '14, 165, 233', // sky-600
      success: '34, 197, 94', // green-500
      danger: '239, 68, 68', // red-500
      neutral: '113, 113, 122', // zinc-500
      textPrimary: '24, 24, 27', // zinc-900
      textSecondary: '82, 82, 91', // zinc-600
      textOnPrimary: '255, 255, 255',
      cardBg: '255, 255, 255',
      cardBgOpacity: 0.75,
      game1: '217, 70, 239', // fuchsia-500
      game2: '14, 165, 233', // sky-600
    },
    darkPalette: {
      primary: '139, 92, 246', // violet-500
      secondary: '236, 72, 153', // pink-500
      accent: '56, 189, 248', // sky-400
      success: '74, 222, 128', // green-400
      danger: '248, 113, 113', // red-400
      neutral: '113, 113, 122', // zinc-500
      textPrimary: '250, 250, 250', // zinc-50
      textSecondary: '161, 161, 170', // zinc-400
      textOnPrimary: '255, 255, 255',
      cardBg: '24, 24, 27', // zinc-900
      cardBgOpacity: 0.8,
      game1: '217, 70, 239', // fuchsia-500
      game2: '14, 165, 233', // sky-600
    },
  },
  // 9. Floresta Enevoada
  {
    id: 'misty-forest',
    name: 'Floresta Enevoada',
    imageUrl: 'https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '100, 116, 139', // slate-500
      secondary: '22, 101, 52', // green-800
      accent: '161, 98, 7', // amber-700
      success: '22, 163, 74', // green-600
      danger: '220, 38, 38', // red-600
      neutral: '120, 113, 108', // stone-500
      textPrimary: '28, 25, 23', // stone-900
      textSecondary: '87, 83, 78', // stone-600
      textOnPrimary: '255, 255, 255',
      cardBg: '243, 244, 246', // gray-100
      cardBgOpacity: 0.75,
      game1: '161, 98, 7', // amber-700
      game2: '22, 101, 52', // green-800
    },
    darkPalette: {
      primary: '100, 116, 139', // slate-500
      secondary: '21, 128, 61', // green-700
      accent: '217, 119, 6', // amber-600
      success: '34, 197, 94', // green-500
      danger: '239, 68, 68', // red-500
      neutral: '120, 113, 108', // stone-500
      textPrimary: '243, 244, 246', // gray-100
      textSecondary: '156, 163, 175', // gray-400
      textOnPrimary: '255, 255, 255',
      cardBg: '31, 41, 55', // gray-800
      cardBgOpacity: 0.8,
      game1: '161, 98, 7', // amber-700
      game2: '22, 101, 52', // green-800
    },
  },
  // 10. Aurora sobre os Picos
  {
    id: 'aurora-peaks',
    name: 'Aurora sobre os Picos',
    imageUrl: 'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    palette: {
      primary: '79, 70, 229', // indigo-600
      secondary: '14, 116, 144', // cyan-700
      accent: '52, 211, 153', // emerald-400
      success: '74, 222, 128', // green-400
      danger: '248, 113, 113', // red-400
      neutral: '156, 163, 175', // gray-400
      textPrimary: '229, 231, 235', // gray-200
      textSecondary: '156, 163, 175', // gray-400
      textOnPrimary: '255, 255, 255',
      cardBg: '30, 41, 59', // slate-800
      cardBgOpacity: 0.75,
      game1: '251, 191, 36', // amber-400
      game2: '79, 70, 229', // indigo-600
    },
    darkPalette: {
      primary: '99, 102, 241', // indigo-500
      secondary: '6, 182, 212', // cyan-500
      accent: '52, 211, 153', // emerald-400
      success: '74, 222, 128', // green-400
      danger: '248, 113, 113', // red-400
      neutral: '100, 116, 139', // slate-500
      textPrimary: '229, 231, 235', // gray-200
      textSecondary: '156, 163, 175', // gray-400
      textOnPrimary: '255, 255, 255',
      cardBg: '15, 23, 42', // slate-900
      cardBgOpacity: 0.8,
      game1: '251, 191, 36', // amber-400
      game2: '79, 70, 229', // indigo-600
    },
  }
];