const publisherModel = require("../models/publisherModel");

async function getAllPublishers(req, res) {
  try {
    res.status(200).json(await publisherModel.getAllPublishers());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function getPublisherById(req, res) {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid publisher id" });
  try {
    const publisher = await publisherModel.getPublisherById(id);
    if (publisher === null)
      return res.status(404).json({ error: "Publisher not found" });
    res.status(200).json(publisher);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function createPublisher(req, res) {
  const { publisherId, name } = req.body || {};
  if (!publisherId || !name)
    return res.status(400).json({ error: "publisherId and name are required" });
  try {
    res.status(201).json(await publisherModel.createPublisher(publisherId, name));
  } catch (err) {
    console.error(err);
    if (err.number === 2627)
      return res.status(409).json({ error: "Publisher ID already exists" });
    res.status(500).json({ error: "Database error" });
  }
}

module.exports = { getAllPublishers, getPublisherById, createPublisher };
