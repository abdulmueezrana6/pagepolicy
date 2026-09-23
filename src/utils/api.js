import axios from 'axios';

class API {
  constructor(url) {
    this.baseURL = url;
  }

  async get(endpoint) {
    try {
      const response = await axios.get(`${this.baseURL}/${endpoint}`);
      return response.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async post(endpoint, data) {
    try {
      const response = await axios.post(`${this.baseURL}/${endpoint}`, data);
      return response.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}

export default API;