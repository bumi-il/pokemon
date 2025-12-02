import { connect } from 'mongoose';

const connectToDB = async () => {
    try {
        await connect(process.env.MONGODB_URI);
    } catch (error) {
        console.error(error)
        throw new Error("Cannot connect to MongoDB 😖");
    }
}

export default connectToDB;