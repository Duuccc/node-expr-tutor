const connection = require("../config/database")

const getAllUser = async () => {
    let [results, fields] = await connection.query("SELECT * FROM Users")
    return results
}

const getUserById = async (userId) => {
    let [results, fields] = await connection.query("SELECT * FROM Users WHERE id = ?", [userId])

    let user = results && results.length > 0 ? results[0] : {}

    return user
}

const updateUserByID = async (email, name, city, id) => {
    const [results, fields] = await connection.query(
        `UPDATE Users 
        SET email=?, name=?, city=?
        WHERE id=?`,
        [email, name, city, id]
    )
}

const deleteUserByID = async (userId) => {
    await connection.query(
        `DELETE FROM Users
        WHERE id = ?`,
        [userId]
    )
}

module.exports = {
    getAllUser,
    getUserById,
    updateUserByID,
    deleteUserByID
}