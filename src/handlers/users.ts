import { Request, Response } from "express";
import { CreateUserDto } from "../dtos/CreateUser.dto";
import { CreateUserDtoParams } from "../types/query-params";
import { User } from "../types/response";

export function getUsers(request: Request, response: Response) {
    response.send([]);
}

export function getUserById(request: Request, response: Response) {
    response.send({});
}

export function createUser(
    request: Request<{},{},CreateUserDto, CreateUserDtoParams>, 
    response: Response<User>) {
    response.status(201).send({
        id: 1,
        username: "haafi",
        email: "haafi@gmail.com"
    });}