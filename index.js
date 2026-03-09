const baseUri = "https://api.fbi.gov/wanted/v1/list"

Vue.createApp({

data() {
return {
wanted: [],
error: null
}
},

methods: {

async getWanted() {

try {

const response = await axios.get(baseUri)

this.wanted = response.data.items
this.error = null

}

catch (ex) {

this.error = ex.message
this.wanted = []

}

},

getPersonImage(person) {
  // The FBI wanted API returns an images array with URL fields like "thumb" or "original".
  // We fall back gracefully if a particular size isn't available.
  const image = person.images?.[0]
  return image?.thumb || image?.original || image?.large || ""
}

}

}).mount("#app")