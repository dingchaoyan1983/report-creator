import { Core }  from "@mescius/activereportsjs";

export async function exportPdf() {
    const report = new Core.PageReport();
    await report.load(`/Frontstore.json`);
    const document = await report.run();
    document.print(undefined, x => console.log(`${x} pages ready`), () => {
        return false;
    });
}