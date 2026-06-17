import { TextStyle, ViewStyle } from 'react-native';

export interface TobBarButton {
  text?: string;
  iconName?: string;
  onPress: () => void;
  style?: TextStyle;
}

export interface ITobBarController {
  title?: string;
  backTitle?: string;
  onBackPress?: () => void;
  leftAction?: TobBarButton; // для вариантов, где слева просто Action без стрелки
  rightButtons?: TobBarButton[];
  containerStyle?: ViewStyle;
}
