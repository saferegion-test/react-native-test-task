import { StyleSheet } from 'react-native';

/*
 * Темы на коленке
 */
const THEME = {
  tintColor: 'rgba(249, 98, 125, 1)',
  titleColor: '#000000',
  borderColor: '#B2B2B2',
  backgroundColor: '#FFFFFF',
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.backgroundColor,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: THEME.borderColor,
  },
  content: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  leftContainer: {
    flex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: '100%',
  },
  titleContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  rightContainer: {
    flex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 3,
    height: '100%',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: THEME.titleColor,
    textAlign: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -8,
  },
  backTitle: {
    fontSize: 17,
    fontWeight: '400',
    color: THEME.tintColor,
  },
  actionText: {
    fontSize: 17,
    fontWeight: '400',
    color: THEME.tintColor,
  },
  rightButton: {
    height: '100%',
    minHeight: 44,
  },
  rightButtonSquare: {
    width: 44,
    right: -13, // для визуального выравнивания по правому краю
  },
  iconPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 28,
    fontWeight: '300',
    top: -2,
    color: THEME.tintColor,
  },
});

export default styles;
