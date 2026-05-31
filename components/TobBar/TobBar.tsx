import React, { FC } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import styles from './TobBar.style';
import { ITobBarController, TobBarButton } from './TobBar.model';

const iconTextBase = {
  fontSize: 30,
  color: '#F9627D',
  includeFontPadding: false,
  fontWeight: '300'
};

const IconBack = () => (
  <Text style={[iconTextBase]}>
    {'‹'}
  </Text>
);

const IconPlus = () => (
  <Text style={[iconTextBase]}>
    {'+'}
  </Text>
);

export const TobBar: FC<ITobBarController> = (props) => {
  const { title, backTitle, onBack, rightButtons = [] } = props;
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const hasBack = !!(backTitle || onBack);

  return (
    <View style={[styles.wrapper, { paddingTop: top > 0 ? top : 16 }]}>
      <View style={styles.container}>

        {/* Левая колонка */}
        <View style={styles.sideContainer}>
          {hasBack && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBack}
              activeOpacity={0.6}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
               <IconBack />
              {backTitle ? (
                <Text style={styles.backTitle} numberOfLines={1}>
                  {backTitle}
                </Text>
              ) : null}
            </TouchableOpacity>
          )}
        </View>

        {/* Центр */}
        <View style={styles.centerContainer}>
          <Text style={styles.text} numberOfLines={1}>
            {title}
          </Text>
        </View>

        {/* Правая колонка */}
        <View style={styles.rightSideContainer}>
          <View style={styles.rightButtonsContainer}>
            {rightButtons.map((btn: TobBarButton, idx: number) => (
              <TouchableOpacity
                key={idx}
                onPress={btn.onPress}
                style={styles.rightButton}
                activeOpacity={0.6}
                hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
              >
                <IconPlus />
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </View>
    </View>
  );
};

TobBar.displayName = 'TobBar';