import { TextStyle } from 'react-native';

export const fontFamilies = {
  serifRegular: 'PlayfairDisplay_400Regular',
  serifSemiBold: 'PlayfairDisplay_600SemiBold',
  serifBold: 'PlayfairDisplay_700Bold',
  sansRegular: 'Poppins_400Regular',
  sansMedium: 'Poppins_500Medium',
  sansSemiBold: 'Poppins_600SemiBold',
  sansBold: 'Poppins_700Bold',
} as const;

export const typography = {
  displayHero: {
    fontFamily: fontFamilies.serifBold,
    fontSize: 46,
    lineHeight: 54,
    letterSpacing: 0,
  },
  h1Section: {
    fontFamily: fontFamilies.serifBold,
    fontSize: 44,
    lineHeight: 50,
    letterSpacing: 0,
  },
  h2Card: {
    fontFamily: fontFamilies.serifSemiBold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: 0,
  },
  title: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
  },
  subtitle: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: 18,
    lineHeight: 26,
    letterSpacing: 0,
  },
  body: {
    fontFamily: fontFamilies.sansRegular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyStrong: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  caption: {
    fontFamily: fontFamilies.sansRegular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  input: {
    fontFamily: fontFamilies.sansRegular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  button: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.3,
  },
  buttonCompact: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
  buttonRegular: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.3,
  },
  wineCardAuthor: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  wineCardLocation: {
    fontFamily: fontFamilies.sansRegular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
  },
  wineCardTitle: {
    fontFamily: fontFamilies.serifBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
  },
  wineCardBody: {
    fontFamily: fontFamilies.sansRegular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: 0,
  },
  wineCardMeta: {
    fontFamily: fontFamilies.sansRegular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  wineCardBadge: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
  chip: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  ratingBadge: {
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
  ratingValue: {
    fontFamily: fontFamilies.sansRegular,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0,
  },
} satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;
