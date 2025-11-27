require('dotenv').config(); // Tambahkan baris ini di paling atas file config.js

module.exports = {
  // Bot Identity
  botName: "Minecret Bot", // Nama bot kamu
  ownerID: "Minecret", // Ganti dengan Nama Kamu

  //API DATABASE RPG
  api: {
        baseUrl: "https://api.danafxc.my.id/api/proxy",   // kamu bisa dapat apikey ini dengan beli di https://api.danafxc.my.id/Price-api
        apiKey: process.env.API_KEY_DANA, 
    },

  // Discord Settings
  token: process.env.DISCORD_BOT_TOKEN, // Mengambil token dari .env
  prefix: "!", // Prefix utama untuk bot ini

  clientId:  "1443248774817251428", //client ID bot kamu
  
  //ini pakai kalau misal nya slash / command mau di 1 server aja, optional
  guildID: "1442127314816335992", // ID server tempat bot ini berada

  //fitur braodcast yang bakal di kirim ke beberapa ch yang di input
  broadcastChannels: [
        ""
    ],

    //auto DL
  autoDownload: {
        // Daftarkan semua ID SERVER tempat fitur ini boleh aktif
        enabledServers: [
            "", // Ganti dengan ID SERVER (GUILD ID) Anda
            ""
        ],
        // (Opsional) Daftarkan ID CHANNEL yang ingin dikecualikan di server tersebut
        excludedChannels: [
            "", 
            ""
        ]
    },

  // API Keys
  apikey_lann: process.env.API_KEY_LANN, // Mengambil API key dari .env
// kamu bisa dapat apikey ini dengan beli di https://api.betabotz.eu.org

  apikey_dana: process.env.API_KEY_DANA, // Mengambil API key dari .env
// kamu bisa dapat apikey ini dengan beli di https://api.danafxc.my.id/Price-api


  ownerId: '554627619505700882',

  // Menu & Feature Settings
  menuPublic: false, // Apakah menu public aktif?

  // Channel IDs
  joinChannelId: "1442127317018349663", // ID channel join
  gempaChannelId: "wajib di isi", // ID channel gempa
  growgardenChannelId: "wajib di isi", // ID channel growgarden
  channelIds: {
    rules: "1442133217334268045", // ID channel rules
    pricelist: "wajib di isi", // ID channel pricelist
    ticket: "1443482488449273898", // ID channel ticket
    queue: "wajib di isi", // ID channel queue
  },
};

//isi dari .env


//#DISCORD_BOT_TOKEN=""
//API_KEY_LANN=""
//API_KEY_DANA=""
