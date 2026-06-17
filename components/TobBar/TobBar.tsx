import { FC } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import styles from './TobBar.style';
import { ITobBarController, TobBarButton } from './TobBar.model';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Icon = ({ name }: { name: string }) => (
  <View style={styles.iconPlaceholder}>
    <Text style={styles.iconText}>{name === 'chevron-left' ? '‹' : '+'}</Text>
  </View>
);

const TextButton: FC<{ btn: TobBarButton }> = ({ btn }) => (
  <Text style={[styles.actionText, btn.style]}>{btn.text}</Text>
);

const IconButton: FC<{ btn: TobBarButton }> = ({ btn }) => (
  <Icon name={btn.iconName || 'plus'} />
);

export const TobBar: FC<ITobBarController> = ({
  title,
  backTitle,
  onBackPress,
  leftAction,
  rightButtons = [],
  containerStyle,
}) => {
  const insets = useSafeAreaInsets();
  const paddingTop = Math.max(insets.top, 16);

  return (
    <View style={[styles.container, { paddingTop }, containerStyle]}>
      <View style={styles.content}>
        {/* ЛЕВАЯ ЧАСТЬ */}
        <View style={styles.leftContainer}>
          {backTitle !== undefined ? (
            <TouchableOpacity
              accessibilityRole="button"
              onPress={onBackPress}
              style={styles.backButton}
              activeOpacity={0.7}
            >
              <Icon name="chevron-left" />
              {backTitle.length > 0 && (
                <Text style={styles.backTitle} numberOfLines={1}>
                  {backTitle}
                </Text>
              )}
            </TouchableOpacity>
          ) : leftAction ? (
            <TouchableOpacity
              accessibilityRole="button"
              onPress={leftAction.onPress}
              activeOpacity={0.7}
            >
              <Text style={[styles.actionText, leftAction.style]}>
                {leftAction.text}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* ЦЕНТРАЛЬНАЯ ЧАСТЬ */}
        <View style={styles.titleContainer}>
          {title ? (
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
          ) : null}
        </View>

        {/* ПРАВАЯ ЧАСТЬ */}
        <View style={styles.rightContainer}>
          {rightButtons.slice(0, 3).map((btn, index) => {
            const isTextButton = !!btn.text;

            return (
              <TouchableOpacity
                key={`${btn.iconName || btn.text}-${index}`}
                accessibilityRole="button"
                onPress={btn.onPress}
                style={[
                  styles.rightButton,
                  !isTextButton && styles.rightButtonSquare, // не лучшее решение
                ]}
                activeOpacity={0.7}
              >
                {isTextButton ? (
                  <TextButton btn={btn} />
                ) : (
                  <IconButton btn={btn} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

TobBar.displayName = 'TobBar';
