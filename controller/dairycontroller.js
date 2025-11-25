const Dairy = require('../model/dairy');

const adddairy = async (req, res) => {
    try {
        const { title, highlight, mainContnent } = req.body;

        const newDairy = new Dairy({
            title,
            highlight,
            mainContnent
        });

        res.status(201).json({
            success: true,
            message: "Dairy entry added successfully",
            data: await newDairy.save()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to add dairy entry",
            error: error.message
        });
    }
};

const getdairy = async (req, res) => {
    try {
        const dairies = await Dairy.find();
        res.status(200).json({
            success: true,
            data: dairies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve dairy entries",
            error: error.message
        });
    }
}

const deleteDairy = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedDairy = await Dairy.findByIdAndDelete(id); 
        if (!deletedDairy) {
            return res.status(404).json({
                success: false,
                message: "Dairy entry not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Dairy entry deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete dairy entry",
            error: error.message
        });
    }
};

module.exports = { adddairy, getdairy, deleteDairy};