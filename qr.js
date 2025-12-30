// Replace with the URL of your page
const pageUrl = "https://your-page-url.com";

QRCode.toCanvas(document.getElementById("qrcode"), pageUrl, function (error) {
  if (error) console.error(error);
  else console.log("QR code generated!");
});
