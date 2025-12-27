import { Request, Response } from 'express';
import { CreateUserDto } from '../dtos/CreateUser.dto';
import { User } from '../types/response';

export function getUsers(req: Request, res: Response) {
  res.send([]);
}

export function getUserById(req: Request, res: Response) {
  res.send([]);
}

export function createUser(
  req: Request<{}, {}, CreateUserDto>,
  res: Response<User>
) {
  // const { username, email, password } = req.body;
  return res.status(201).send({
    id: 1,
    email: 'test@tet.com',
    username: 'testUser',
  });
}
