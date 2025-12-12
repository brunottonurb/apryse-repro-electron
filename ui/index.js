(async () => {
    const publicPath = await window.api.getPdfTronPublicPath();
    console.log('Absolute path:', publicPath);

    const instance = await WebViewer({
        path: publicPath,
        // initialDoc: "https://apryse.s3.amazonaws.com/public/files/samples/WebviewerDemoDoc.pdf",
        fullAPI: true,
    }, document.getElementById('viewer'));

    console.log('WebViewer loaded', instance);

    // get doc as buffer
    const response = await fetch("https://apryse.s3.amazonaws.com/public/files/samples/WebviewerDemoDoc.pdf");
    const arrayBuffer = await response.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    // load document after WebViewer is ready
    await instance.Core.documentViewer.loadDocument(uint8Array, { extension: 'pdf' });
})();
