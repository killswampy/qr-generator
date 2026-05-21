import QRCode from "qrcode";

async function generateQRCode(text: string, size: number) {
    try {
        const qr = await QRCode.toString(text, {
            type: "terminal",
            small: size < 5
        });

        console.log(qr);
    } catch (error) {
        console.error("Ошибка генерации QR-кода.");
    }
}

function getSizeArg(args: string[]): number {
    const sizeIndex = args.indexOf("--size");

    if (sizeIndex !== -1 && args[sizeIndex + 1]) {
        const size = Number(args[sizeIndex + 1]);

        if (!isNaN(size) && size > 0) {
            return size;
        }
    }

    return 4;
}

async function main() {
    const args = process.argv.slice(2);

    const command = args[0];

    if (command !== "generate") {
        console.log("Использование:");
        console.log('npm start -- generate "text" --size 8');
        return;
    }

    const text = args[1];

    if (!text) {
        console.error("Ошибка: Укажите текст или ссылку.");
        return;
    }

    const size = getSizeArg(args);

    await generateQRCode(text, size);
}

main();