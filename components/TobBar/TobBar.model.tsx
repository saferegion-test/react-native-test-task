export interface TobBarButton {
  iconName: string;
  onPress: () => void;
}

export interface ITobBarController {
  title: string;
  backTitle?: string;
  onBack?: () => void;
  rightButtons?: TobBarButton[];
}