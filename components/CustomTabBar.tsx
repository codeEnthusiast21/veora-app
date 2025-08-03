import React from 'react';
import { View, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Svg, Path } from 'react-native-svg';
import { HomeIcon, ScanIcon, CartIcon, ProfileIcon } from '../assets/icons/Icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const { width } = Dimensions.get('window');
const TAB_BAR_HEIGHT = 88;
const SVG_HEIGHT = 110;

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();
  const bottomPadding = insets.bottom;

  const path = `
    M0,30
    Q${width * 0.1},30 ${width * 0.1},30
    L${width * 0.35},30
    C${width * 0.38},30 ${width * 0.4},10 ${width * 0.5},10
    C${width * 0.6},10 ${width * 0.62},30 ${width * 0.65},30
    L${width * 0.9},30
    Q${width * 0.9},30 ${width},30
    L${width},${SVG_HEIGHT}
    L0,${SVG_HEIGHT}
    L0,30
  `;

  return (
    <View
      className="absolute bottom-0 w-full"
      style={{ height: TAB_BAR_HEIGHT + bottomPadding }}
    >
      <Svg width={width} height={SVG_HEIGHT} style={{ position: 'absolute', top: - (SVG_HEIGHT - TAB_BAR_HEIGHT) }}>
        <Path d={path} fill="#436850" />
      </Svg>

      <View className="flex-row justify-around items-center" style={{ height: TAB_BAR_HEIGHT }}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const renderIcon = () => {
            const color = isFocused ? '#FBFADA' : '#ADBC9F';
            switch (route.name) {
              case 'Home':
                return <HomeIcon color={color} />;
              case 'Scan':
                return <ScanIcon color={color} />;
              case 'Cart':
                return <CartIcon color={color} />;
              case 'Profile':
                return <ProfileIcon color={color} />;
              default:
                return null;
            }
          };
          
          const isScanButton = route.name === 'Scan';

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              className={`flex-1 items-center justify-center ${isScanButton ? '-mt-10' : ''}`}
            >
              {isScanButton ? (
                <View className="w-16 h-16 bg-secondary-green rounded-full items-center justify-center border-4 border-primary-green">
                   {renderIcon()}
                </View>
              ) : (
                renderIcon()
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default CustomTabBar;
