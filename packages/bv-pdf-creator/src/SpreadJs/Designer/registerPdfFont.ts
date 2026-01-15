import msyh from "./fonts/msyh.ttf";
import simsun from "./fonts/simsun.ttf";
import simsunbd from "./fonts/simsunbd.ttf";
import GC from "@grapecity-software/spread-sheets";

export const registerPdfFont = () => {
    const fonts = {
        normal: simsun,
        bold: simsunbd
    };
    GC.Spread.Sheets.PDF.PDFFontsManager.registerFont("simsun", fonts);
}