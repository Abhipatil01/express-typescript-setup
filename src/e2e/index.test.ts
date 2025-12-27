import request from 'supertest';
import app from '../app';

describe('/api/users', () => {
  it('should return empty array when getting /api/users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.body).toStrictEqual([]);
  });
});
