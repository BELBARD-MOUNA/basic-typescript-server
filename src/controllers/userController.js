
//Standarized response function 
import { createUserService, 
         getAllUsersService, 
         getUserByIdService, 
         updateUserService, 
         deleteUserService 
        } from '../models/userModel.js';

const handleResponse = (res, status,message, data = null) => {
    res.status(status).json({ status,
        message,
         data
         });
}

export const createUser = async (req, res, next) => {
     const { name, email, password, adresse } = req.body; 
     console.log('Creating user:', { name, email, password, adresse });
    try {
        const createUser = await createUserService(
            name ? name : '', 
            email ? email : '', 
            password ? password : '', 
            adresse ? adresse : ''
        );
        handleResponse(res, 201, 'User created successfully', createUser);
    } catch (error) {
        next(error);
    }
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, 200, 'Users fetched successfully', users);
    } catch (error) {
        next(error);
    }
};

export const getUserById = async (req, res, next) => {
    const { id } = req.params;
    try {
        const getUserById = await getUserByIdService(id);
        if (getUserById) {
            handleResponse(res, 200, 'User fetched successfully', getUserById);
        } else {
            handleResponse(res, 404, 'User not found');
        }
    } catch (error) {
        next(error);
    }
};


export const updateUser = async (req, res, next) => {
     const { id } = req.params;
     const { name, email, adresse } = req.body; 
    try {
        const updatedUser = await updateUserService(id, name, email, adresse);
        handleResponse(res, 200, 'User updated successfully', updatedUser);
    } catch (error) {
        next(error);
    }
};


export const deleteUser = async (req, res, next) => {
    const { id } = req.params;
    try {
        await deleteUserService(id);
        handleResponse(res, 204, 'User deleted successfully');
    } catch (error) {
        next(error);
    }
};