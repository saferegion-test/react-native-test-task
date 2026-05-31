import { StyleSheet, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SIDE_WIDTH = SCREEN_WIDTH * 0.35;

export default StyleSheet.create({
  wrapper: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
  },

  sideContainer: {
    width: SIDE_WIDTH,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: 17,
  },

  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    includeFontPadding: false,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 44,
    minHeight: 44,
  },

  backTitle: {
    fontSize: 17,
    fontWeight: '400',
    color: '#F9627D',
    marginLeft: 4,
    flexShrink: 1,

  },

  rightSideContainer: {
    width: SIDE_WIDTH,
    alignItems: 'flex-end',
    justifyContent: 'center',

  },

  rightButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rightButton: {
    marginLeft: 4,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});