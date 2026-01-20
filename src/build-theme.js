const fs = require('fs');
const path = require('path');

// Solarized Color Palette
const palette = {
  // Base colors
  base03:  '#002b36', // background
  base02:  '#073642', // background highlights
  base01:  '#586e75', // comments, secondary content
  base00:  '#657b83', //
  base0:   '#839496', // body text
  base1:   '#93a1a1', // optional emphasized content
  base2:   '#eee8d5', //
  base3:   '#fdf6e3', // emphasized content

  // Accent colors
  yellow:  '#b58900',
  orange:  '#cb4b16',
  red:     '#dc322f',
  magenta: '#d33682',
  violet:  '#6c71c4',
  blue:    '#268bd2',
  cyan:    '#2aa198',
  green:   '#859900',

  // Transparent
  transparent: '#00000000',
  shadow: '#00000050',
  scrollbarBg: '#58607580',
};

const p = palette;

const theme = {
  name: 'Solarized Dark',
  type: 'dark',
  colors: {
    // Editor
    'editor.background': p.base03,
    'editor.foreground': p.base0,
    'editor.lineHighlightBackground': p.base02,
    'editor.selectionBackground': p.base02,
    'editor.selectionHighlightBackground': p.base02,
    'editor.wordHighlightBackground': p.base02,
    'editor.wordHighlightStrongBackground': p.base02,
    'editor.findMatchBackground': p.base02,
    'editor.findMatchHighlightBackground': p.base02,
    'editor.hoverHighlightBackground': p.base02,
    'editorCursor.foreground': p.base0,
    'editorLineNumber.foreground': p.base01,
    'editorLineNumber.activeForeground': p.base0,
    'editorIndentGuide.background1': p.base02,
    'editorIndentGuide.activeBackground1': p.base01,
    'editorWhitespace.foreground': p.base02,
    'editorBracketMatch.background': p.base02,
    'editorBracketMatch.border': p.base1,
    'editorGutter.background': p.base03,
    'editorGutter.addedBackground': p.green,
    'editorGutter.modifiedBackground': p.blue,
    'editorGutter.deletedBackground': p.red,
    'editorError.foreground': p.red,
    'editorWarning.foreground': p.yellow,
    'editorInfo.foreground': p.blue,

    // Activity Bar
    'activityBar.background': p.base03,
    'activityBar.foreground': p.base0,
    'activityBar.inactiveForeground': p.base01,
    'activityBarBadge.background': p.blue,
    'activityBarBadge.foreground': p.base3,

    // Sidebar
    'sideBar.background': p.base03,
    'sideBar.foreground': p.base0,
    'sideBar.border': p.base02,
    'sideBarTitle.foreground': p.base0,
    'sideBarSectionHeader.background': p.base02,
    'sideBarSectionHeader.foreground': p.base0,

    // List
    'list.activeSelectionBackground': p.base02,
    'list.activeSelectionForeground': p.base3,
    'list.inactiveSelectionBackground': p.base02,
    'list.inactiveSelectionForeground': p.base0,
    'list.hoverBackground': p.base02,
    'list.hoverForeground': p.base0,
    'list.focusBackground': p.base02,
    'list.focusForeground': p.base0,
    'list.highlightForeground': p.blue,

    // Status Bar
    'statusBar.background': p.base02,
    'statusBar.foreground': p.base0,
    'statusBar.debuggingBackground': p.orange,
    'statusBar.debuggingForeground': p.base3,
    'statusBar.noFolderBackground': p.base02,
    'statusBar.noFolderForeground': p.base0,
    'statusBarItem.hoverBackground': p.base01,
    'statusBarItem.remoteBackground': p.blue,
    'statusBarItem.remoteForeground': p.base3,

    // Title Bar
    'titleBar.activeBackground': p.base03,
    'titleBar.activeForeground': p.base0,
    'titleBar.inactiveBackground': p.base03,
    'titleBar.inactiveForeground': p.base01,
    'titleBar.border': p.base02,

    // Tabs
    'tab.activeBackground': p.base03,
    'tab.activeForeground': p.base3,
    'tab.inactiveBackground': p.base02,
    'tab.inactiveForeground': p.base0,
    'tab.border': p.base02,
    'tab.activeBorder': p.blue,
    'tab.activeBorderTop': p.blue,

    // Editor Groups
    'editorGroupHeader.tabsBackground': p.base02,
    'editorGroupHeader.tabsBorder': p.base02,
    'editorGroup.border': p.base02,

    // Panel
    'panel.background': p.base03,
    'panel.border': p.base02,
    'panelTitle.activeForeground': p.base0,
    'panelTitle.inactiveForeground': p.base01,
    'panelTitle.activeBorder': p.blue,

    // Terminal
    'terminal.background': p.base03,
    'terminal.foreground': p.base0,
    'terminal.ansiBlack': p.base02,
    'terminal.ansiBlue': p.blue,
    'terminal.ansiCyan': p.cyan,
    'terminal.ansiGreen': p.green,
    'terminal.ansiMagenta': p.magenta,
    'terminal.ansiRed': p.red,
    'terminal.ansiWhite': p.base2,
    'terminal.ansiYellow': p.yellow,
    'terminal.ansiBrightBlack': p.base01,
    'terminal.ansiBrightBlue': p.base0,
    'terminal.ansiBrightCyan': p.base1,
    'terminal.ansiBrightGreen': p.base01,
    'terminal.ansiBrightMagenta': p.violet,
    'terminal.ansiBrightRed': p.orange,
    'terminal.ansiBrightWhite': p.base3,
    'terminal.ansiBrightYellow': p.base00,

    // Button
    'button.background': p.blue,
    'button.foreground': p.base3,
    'button.hoverBackground': p.cyan,

    // Input
    'input.background': p.base02,
    'input.foreground': p.base0,
    'input.border': p.base01,
    'input.placeholderForeground': p.base01,
    'inputOption.activeBorder': p.blue,

    // Dropdown
    'dropdown.background': p.base02,
    'dropdown.foreground': p.base0,
    'dropdown.border': p.base01,

    // Quick Input (Cmd+P)
    'quickInput.background': p.base03,
    'quickInput.foreground': p.base0,
    'quickInputTitle.background': p.base02,
    'quickInputList.focusBackground': p.base02,
    'quickInputList.focusForeground': p.base3,
    'quickInputList.focusIconForeground': p.base3,

    // Scrollbar
    'scrollbar.shadow': p.transparent,
    'scrollbarSlider.background': p.scrollbarBg,
    'scrollbarSlider.hoverBackground': p.base01,
    'scrollbarSlider.activeBackground': p.base0,

    // Badge
    'badge.background': p.blue,
    'badge.foreground': p.base3,

    // Progress Bar
    'progressBar.background': p.blue,

    // Breadcrumb
    'breadcrumb.foreground': p.base0,
    'breadcrumb.focusForeground': p.base3,
    'breadcrumb.activeSelectionForeground': p.base3,
    'breadcrumbPicker.background': p.base02,

    // Git Decorations
    'gitDecoration.addedResourceForeground': p.green,
    'gitDecoration.modifiedResourceForeground': p.blue,
    'gitDecoration.deletedResourceForeground': p.red,
    'gitDecoration.untrackedResourceForeground': p.green,
    'gitDecoration.ignoredResourceForeground': p.base01,
    'gitDecoration.conflictingResourceForeground': p.orange,

    // Debug
    'debugToolBar.background': p.base02,
    'debugIcon.breakpointForeground': p.red,
    'debugIcon.startForeground': p.green,

    // Peek View
    'peekView.border': p.blue,
    'peekViewEditor.background': p.base02,
    'peekViewResult.background': p.base03,
    'peekViewTitle.background': p.base02,
    'peekViewTitleLabel.foreground': p.base0,
    'peekViewTitleDescription.foreground': p.base01,

    // Minimap
    'minimap.background': p.base03,
    'minimap.selectionHighlight': p.base02,

    // Notifications
    'notificationCenter.border': p.base02,
    'notifications.background': p.base02,
    'notifications.foreground': p.base0,
    'notificationsErrorIcon.foreground': p.red,
    'notificationsWarningIcon.foreground': p.yellow,
    'notificationsInfoIcon.foreground': p.blue,

    // General
    'focusBorder': p.blue,
    'foreground': p.base0,
    'widget.shadow': p.shadow,
    'selection.background': p.base02,
    'descriptionForeground': p.base01,
    'errorForeground': p.red,
    'icon.foreground': p.base0,
  },
  tokenColors: [
    {
      name: 'Comment',
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: p.base01, fontStyle: 'italic' },
    },
    {
      name: 'String',
      scope: ['string', 'string.quoted'],
      settings: { foreground: p.cyan },
    },
    {
      name: 'Number',
      scope: ['constant.numeric'],
      settings: { foreground: p.magenta },
    },
    {
      name: 'Built-in constant',
      scope: ['constant.language'],
      settings: { foreground: p.yellow },
    },
    {
      name: 'User-defined constant',
      scope: ['constant.character', 'constant.other'],
      settings: { foreground: p.orange },
    },
    {
      name: 'Keyword',
      scope: ['keyword', 'keyword.control', 'keyword.operator.new'],
      settings: { foreground: p.green },
    },
    {
      name: 'Operator',
      scope: ['keyword.operator'],
      settings: { foreground: p.green },
    },
    {
      name: 'Storage',
      scope: ['storage', 'storage.type', 'storage.modifier'],
      settings: { foreground: p.green },
    },
    {
      name: 'Class name',
      scope: ['entity.name.class', 'entity.name.type.class'],
      settings: { foreground: p.yellow },
    },
    {
      name: 'Inherited class',
      scope: ['entity.other.inherited-class'],
      settings: { foreground: p.blue },
    },
    {
      name: 'Function name',
      scope: ['entity.name.function', 'support.function'],
      settings: { foreground: p.blue },
    },
    {
      name: 'Function argument',
      scope: ['variable.parameter'],
      settings: { foreground: p.orange },
    },
    {
      name: 'Tag name',
      scope: ['entity.name.tag'],
      settings: { foreground: p.blue },
    },
    {
      name: 'Tag attribute',
      scope: ['entity.other.attribute-name'],
      settings: { foreground: p.yellow },
    },
    {
      name: 'Library function',
      scope: ['support.function'],
      settings: { foreground: p.blue },
    },
    {
      name: 'Library constant',
      scope: ['support.constant'],
      settings: { foreground: p.violet },
    },
    {
      name: 'Library class/type',
      scope: ['support.type', 'support.class'],
      settings: { foreground: p.yellow },
    },
    {
      name: 'Library variable',
      scope: ['support.other.variable'],
      settings: { foreground: p.base0 },
    },
    {
      name: 'Variable',
      scope: ['variable', 'variable.other'],
      settings: { foreground: p.base0 },
    },
    {
      name: 'Invalid',
      scope: ['invalid'],
      settings: { foreground: p.red },
    },
    {
      name: 'Invalid deprecated',
      scope: ['invalid.deprecated'],
      settings: { foreground: p.magenta },
    },
    {
      name: 'JSON Key',
      scope: ['support.type.property-name.json'],
      settings: { foreground: p.base0 },
    },
    {
      name: 'Punctuation',
      scope: ['punctuation'],
      settings: { foreground: p.base0 },
    },
    {
      name: 'Markdown Heading',
      scope: ['markup.heading', 'entity.name.section.markdown'],
      settings: { foreground: p.yellow, fontStyle: 'bold' },
    },
    {
      name: 'Markdown Bold',
      scope: ['markup.bold'],
      settings: { foreground: p.orange, fontStyle: 'bold' },
    },
    {
      name: 'Markdown Italic',
      scope: ['markup.italic'],
      settings: { foreground: p.magenta, fontStyle: 'italic' },
    },
    {
      name: 'Markdown Link',
      scope: ['markup.underline.link'],
      settings: { foreground: p.blue },
    },
    {
      name: 'Markdown Code',
      scope: ['markup.inline.raw', 'markup.fenced_code.block'],
      settings: { foreground: p.cyan },
    },
    {
      name: 'CSS Selector',
      scope: ['entity.other.attribute-name.class.css', 'entity.other.attribute-name.id.css'],
      settings: { foreground: p.yellow },
    },
    {
      name: 'CSS Property',
      scope: ['support.type.property-name.css'],
      settings: { foreground: p.base0 },
    },
    {
      name: 'CSS Value',
      scope: ['support.constant.property-value.css'],
      settings: { foreground: p.cyan },
    },
    {
      name: 'Type',
      scope: ['entity.name.type', 'support.type'],
      settings: { foreground: p.yellow },
    },
    {
      name: 'Namespace',
      scope: ['entity.name.namespace', 'entity.name.module'],
      settings: { foreground: p.yellow },
    },
    {
      name: 'Decorator',
      scope: ['meta.decorator', 'punctuation.decorator'],
      settings: { foreground: p.orange },
    },
    {
      name: 'Escape character',
      scope: ['constant.character.escape'],
      settings: { foreground: p.orange },
    },
    {
      name: 'Regex',
      scope: ['string.regexp'],
      settings: { foreground: p.red },
    },
    {
      name: 'this/self',
      scope: ['variable.language.this', 'variable.language.self'],
      settings: { foreground: p.magenta },
    },
  ],
};

// Write theme file
const outPath = path.join(__dirname, '..', 'themes', 'solarized-dark.json');
fs.writeFileSync(outPath, JSON.stringify(theme, null, 2));
console.log(`Theme written to ${outPath}`);
