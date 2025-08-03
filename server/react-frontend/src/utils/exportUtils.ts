import ReactDOMServer from 'react-dom/server';

function imageURLToBase64(imgUrl) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.onload = function () {
            const reader = new FileReader();
            reader.onloadend = function () {
                resolve(reader.result);
            };
            reader.readAsDataURL(xhr.response);
        };
        xhr.onerror = reject;
        xhr.open('GET', imgUrl);
        xhr.responseType = 'blob';
        xhr.send();
    });
}

async function convertImagesToBase64(htmlContent) {
    const imgTagRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;
    const matches = [...htmlContent.matchAll(imgTagRegex)];
    for (const match of matches) {
        const [imgTag, imgUrl] = match;
        const base64Data = await imageURLToBase64(imgUrl);
        const newImgTag = imgTag.replace(imgUrl, base64Data);
        htmlContent = htmlContent.replace(imgTag, newImgTag);
    }
    return htmlContent;
}

export async function exportToHTML() {
    const appHtml = ReactDOMServer.renderToStaticMarkup(
        // Pass the main app component here
    );

    // Inline all CSS
    const styleSheets = [
        `/* Add all collected CSS here */`
    ];

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>${styleSheets.join(' ')}</style>
    </head>
    <body>${appHtml}</body>
    </html>`;

    const htmlWithBase64Images = await convertImagesToBase64(htmlContent);
    const blob = new Blob([htmlWithBase64Images], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'presentation.html';
    link.click();
}
