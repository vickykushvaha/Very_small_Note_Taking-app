import axios from 'axios';

const BACKEND_URL=axios.create({
    baseURL:"http://localhost:9090/api/v1/note"
});

export default BACKEND_URL