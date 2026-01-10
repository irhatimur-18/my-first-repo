import User from "../models/userModel.js";

// نیا یوزر بنائیں
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, roll } = req.body;
    if (!name || !email || !password || !roll) {
      return res.status(400).json({ message: "تمام fields ضروری ہیں" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User پہلے سے موجود ہے" });
    }

    const newUser = await User.create({ name, email, password, roll });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// تمام یوزرز لائیں
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// یوزر کو اپڈیٹ کریں
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedUser) return res.status(404).json({ message: "User نہیں ملا" });
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// یوزر کو ڈیلیٹ کریں
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ message: "User نہیں ملا" });
    res.json({ message: "User کامیابی سے delete ہوگیا" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};