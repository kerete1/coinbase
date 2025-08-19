// Path: netlify/functions/capture-code.js
exports.handler = async (event, context) => {
  const code = event.queryStringParameters?.code;


  if (!code) {
    return { statusCode: 400, body: "No code found" };
  }


  // This goes to Netlify Function logs (private to you)
  console.log("OAuth code received:", code);


  // You can also log extra info safely if you want:
  // console.log("Headers:", event.headers);


  return {
    statusCode: 200,
    body: "Authorization code captured successfully",
  };
};