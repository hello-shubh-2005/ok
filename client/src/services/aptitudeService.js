import api from './api';

export const aptitudeService = {
  getTopics: (category) => 
    api.get(`/aptitude/topics/${category}`),
  getTopicDetail: (category, topicId) => 
    api.get(`/aptitude/topics/${category}/${topicId}`),
  submitAnswers: (data) => 
    api.post('/aptitude/submit', data),
  getUserProgress: (category) => 
    api.get('/aptitude/progress', { params: { category } }),
};

export default aptitudeService;