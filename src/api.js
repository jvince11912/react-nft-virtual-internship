import axios from 'axios'

const api = axios.create({
  baseURL: 'https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const newItemsApi = axios.create({
  baseURL: 'https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const topSellersApi = axios.create({
  baseURL: 'https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers',
  headers: {
    'Content-Type': 'application/json',
  },
})


export const exploreItemsApi = axios.create({
  baseURL: 'https://us-central1-nft-cloud-functions.cloudfunctions.net/explore',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const authorsApi = axios.create({
  baseURL: 'https://us-central1-nft-cloud-functions.cloudfunctions.net/authors',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const detailsApi = axios.create({
  baseURL: 'https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails',
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api