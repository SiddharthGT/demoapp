const fonts = {
    regular: "Roboto",
    bold: "Roboto-Bold",
    italic: "Roboto-Italic",
    Ptsans: "PTSans-Regular",
  } as const;
  
  export type FontsType = typeof fonts;
  export default fonts;