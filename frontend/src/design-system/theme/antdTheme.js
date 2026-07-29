/**
 * Centralized Ant Design ConfigProvider theme.
 * All antd component styling lives here — never override components individually.
 *
 * Docs: https://ant.design/docs/react/customize-theme
 */

import { colors }     from '../tokens/colors';
import { shadows }    from '../tokens/shadows';
import { fontFamily } from '../tokens/typography';

export const antdTheme = {
  token: {
    // ── Brand ──────────────────────────────────────────────────────────────
    colorPrimary:         colors.primary,
    colorPrimaryHover:    colors.primaryHover,
    colorPrimaryActive:   colors.primaryActive,
    colorPrimaryBg:       colors.primaryLight,

    // ── Status ─────────────────────────────────────────────────────────────
    colorSuccess:         colors.success,
    colorSuccessBg:       colors.successLight,
    colorWarning:         colors.warning,
    colorWarningBg:       colors.warningLight,
    colorError:           colors.danger,
    colorErrorBg:         colors.dangerLight,
    colorInfo:            colors.info,
    colorInfoBg:          colors.infoLight,

    // ── Backgrounds ────────────────────────────────────────────────────────
    colorBgBase:          colors.surface,
    colorBgLayout:        colors.background,
    colorBgContainer:     colors.surface,
    colorBgElevated:      colors.surfaceElevated,
    colorBgSpotlight:     colors.surface,

    // ── Text ───────────────────────────────────────────────────────────────
    colorText:            colors.textPrimary,
    colorTextSecondary:   colors.textSecondary,
    colorTextTertiary:    colors.textTertiary,
    colorTextQuaternary:  colors.muted,
    colorTextDisabled:    colors.disabled,
    colorTextPlaceholder: colors.textTertiary,

    // ── Borders ────────────────────────────────────────────────────────────
    colorBorder:          colors.border,
    colorBorderSecondary: colors.borderLight,
    colorSplit:           colors.divider,

    // ── Typography ─────────────────────────────────────────────────────────
    fontFamily:           fontFamily.sans,
    fontSize:             14,
    fontSizeSM:           12,
    fontSizeLG:           16,
    fontSizeXL:           20,
    fontSizeHeading1:     30,
    fontSizeHeading2:     24,
    fontSizeHeading3:     20,
    fontSizeHeading4:     18,
    fontWeightStrong:     600,
    lineHeight:           1.5714,

    // ── Radius ─────────────────────────────────────────────────────────────
    borderRadius:         8,
    borderRadiusXS:       4,
    borderRadiusSM:       6,
    borderRadiusLG:       12,
    borderRadiusOuter:    16,

    // ── Shadows ────────────────────────────────────────────────────────────
    boxShadow:            shadows.card,
    boxShadowSecondary:   shadows.md,
    boxShadowTertiary:    shadows.sm,

    // ── Motion ─────────────────────────────────────────────────────────────
    motionDurationFast:   '0.10s',
    motionDurationMid:    '0.20s',
    motionDurationSlow:   '0.30s',
    motionEaseInOut:      'cubic-bezier(0.4, 0, 0.2, 1)',
    motionEaseOut:        'cubic-bezier(0.0, 0, 0.2, 1)',
    motionEaseIn:         'cubic-bezier(0.4, 0, 1, 1)',

    // ── Misc ───────────────────────────────────────────────────────────────
    wireframe:            false,
    zIndexPopupBase:      1000,
    controlHeight:        38,
    controlHeightSM:      30,
    controlHeightLG:      46,
  },

  components: {
    // ── Layout ─────────────────────────────────────────────────────────────
    Layout: {
      siderBg:    colors.sidebarBg,
      headerBg:   colors.headerBg,
      bodyBg:     colors.background,
      footerBg:   colors.background,
      headerPadding: '0 24px',
    },

    // ── Menu (sidebar) ─────────────────────────────────────────────────────
    Menu: {
      itemBg:             'transparent',
      itemColor:          colors.sidebarText,
      itemHoverBg:        colors.sidebarHoverBg,
      itemHoverColor:     colors.textPrimary,
      itemSelectedBg:     colors.sidebarActiveBg,
      itemSelectedColor:  colors.sidebarActiveText,
      itemActiveBg:       colors.sidebarActiveBg,
      subMenuItemBg:      'transparent',
      groupTitleColor:    colors.textTertiary,
      iconSize:           16,
      itemMarginBlock:    2,
      itemMarginInline:   8,
      itemPaddingInline:  12,
      itemBorderRadius:   10,
      itemHeight:         42,
      collapsedWidth:     72,
    },

    // ── Button ─────────────────────────────────────────────────────────────
    Button: {
      borderRadius:       8,
      controlHeight:      38,
      controlHeightSM:    30,
      controlHeightLG:    46,
      fontWeight:         500,
      primaryColor:       '#FFFFFF',
    },

    // ── Input ──────────────────────────────────────────────────────────────
    Input: {
      borderRadius:       8,
      controlHeight:      38,
      controlHeightSM:    30,
      controlHeightLG:    46,
      colorBgContainer:   colors.surface,
    },

    // ── Select ─────────────────────────────────────────────────────────────
    Select: {
      borderRadius:       8,
      controlHeight:      38,
      controlHeightLG:    46,
    },

    // ── Card ───────────────────────────────────────────────────────────────
    Card: {
      borderRadius:           12,
      borderRadiusLG:         16,
      colorBgContainer:       colors.cardBg,
      colorBorderSecondary:   colors.cardBorder,
      paddingLG:              20,
      boxShadow:              shadows.card,
      headerFontSize:         15,
      headerFontWeight:       600,
    },

    // ── Avatar ─────────────────────────────────────────────────────────────
    Avatar: {
      colorTextPlaceholder:   colors.primary,
      colorBgBase:            colors.primaryLight,
      borderRadius:           9999,
    },

    // ── Badge ──────────────────────────────────────────────────────────────
    Badge: {
      colorBgContainer:       '#FFFFFF',
      colorError:             colors.danger,
    },

    // ── Tabs ───────────────────────────────────────────────────────────────
    Tabs: {
      cardBg:                 colors.surface,
      inkBarColor:            colors.primary,
      itemSelectedColor:      colors.primary,
      itemHoverColor:         colors.primaryHover,
      itemColor:              colors.textSecondary,
    },

    // ── Table ──────────────────────────────────────────────────────────────
    Table: {
      borderRadius:           12,
      colorBgContainer:       colors.surface,
      headerBg:               colors.borderLight,
      headerColor:            colors.textSecondary,
      headerSortActiveBg:     colors.primaryLight,
      rowHoverBg:             '#F8FAFF',
      borderColor:            colors.border,
      headerSplitColor:       colors.divider,
    },

    // ── Modal ──────────────────────────────────────────────────────────────
    Modal: {
      borderRadius:           16,
      colorBgContainer:       colors.surface,
      boxShadow:              shadows.modal,
    },

    // ── Drawer ─────────────────────────────────────────────────────────────
    Drawer: {
      colorBgContainer:       colors.surface,
    },

    // ── Tag ────────────────────────────────────────────────────────────────
    Tag: {
      borderRadius:           6,
      defaultBg:              colors.borderLight,
      defaultColor:           colors.textSecondary,
    },

    // ── Tooltip ────────────────────────────────────────────────────────────
    Tooltip: {
      colorBgSpotlight:       colors.textPrimary,
      colorTextLightSolid:    '#FFFFFF',
      borderRadius:           8,
      fontSize:               12,
    },

    // ── Spin ───────────────────────────────────────────────────────────────
    Spin: {
      colorPrimary:           colors.primary,
    },

    // ── Skeleton ───────────────────────────────────────────────────────────
    Skeleton: {
      color:                  '#EFF2F7',
      colorGradientEnd:       '#F8FAFC',
    },

    // ── Dropdown ───────────────────────────────────────────────────────────
    Dropdown: {
      borderRadius:           10,
      colorBgElevated:        colors.surface,
      boxShadow:              shadows.dropdown,
      controlItemBgHover:     colors.borderLight,
      controlItemBgActive:    colors.primaryLight,
      colorText:              colors.textPrimary,
    },

    // ── Typography ─────────────────────────────────────────────────────────
    Typography: {
      colorText:              colors.textPrimary,
      colorTextSecondary:     colors.textSecondary,
      colorTextHeading:       colors.textPrimary,
      colorTextDescription:   colors.textSecondary,
      colorLink:              colors.primary,
      colorLinkHover:         colors.primaryHover,
      fontWeightStrong:       600,
    },

    // ── Form ───────────────────────────────────────────────────────────────
    Form: {
      labelColor:             colors.textSecondary,
      labelFontSize:          13,
      labelHeight:            22,
    },

    // ── Divider ────────────────────────────────────────────────────────────
    Divider: {
      colorSplit:             colors.divider,
    },
  },
};

export default antdTheme;
