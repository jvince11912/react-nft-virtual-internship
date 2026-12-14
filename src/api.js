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

export default api
