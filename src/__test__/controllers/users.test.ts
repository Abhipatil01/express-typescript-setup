import { mockRequest, mockResponse } from '../../__mocks__';
import { getUsers } from '../../controllers/users';

describe('getUsers', () => {
  it('Should return array of all users', () => {
    getUsers(mockRequest, mockResponse);
    expect(mockResponse.send).toHaveBeenCalledWith([]);
  });
});
