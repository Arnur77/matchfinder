
import {
  getAllMatches,
  getMatchById,
  createMatch as addMatch,
  updateMatch as editMatch,
  deleteMatch as removeMatch
} from "../models/matchModel.js";

const allowedGames = ["CS2", "Valorant", "Dota 2"];
const allowedSkills = ["Any", "Beginner", "Intermediate", "Advanced"];

function validateMatch(data) {
  const errors = [];

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return ["Request body must be a JSON object."];
  }

  if (
    typeof data.title !== "string" ||
    data.title.trim().length < 3 ||
    data.title.trim().length > 60
  ) {
    errors.push("Title must contain 3-60 characters.");
  }

  if (!allowedGames.includes(data.game)) {
    errors.push("Invalid game.");
  }

  const players = Number(data.playersNeeded);

  if (!Number.isInteger(players) || players < 1 || players > 10) {
    errors.push("Players must be between 1 and 10.");
  }

  if (
    data.skillLevel !== undefined &&
    !allowedSkills.includes(data.skillLevel)
  ) {
    errors.push("Invalid skill level.");
  }

  if (
    typeof data.contact !== "string" ||
    data.contact.trim().length < 2 ||
    data.contact.trim().length > 80
  ) {
    errors.push("Invalid contact information.");
  }

  return errors;
}

function cleanData(data) {
  return {
    title: data.title.trim(),
    game: data.game,
    playersNeeded: Number(data.playersNeeded),
    skillLevel: data.skillLevel || "Any",
    contact: data.contact.trim()
  };
}

export function getAllMatchesController(req, res, next) {
  try {
    res.status(200).json(getAllMatches());
  } catch (error) {
    next(error);
  }
}

export function getMatchByIdController(req, res, next) {
  try {
    const match = getMatchById(req.params.id);

    if (!match) {
      return res.status(404).json({ message: "Match not found." });
    }

    res.status(200).json(match);
  } catch (error) {
    next(error);
  }
}

export function createMatchController(req, res, next) {
  try {
    const errors = validateMatch(req.body);

    if (errors.length) {
      return res.status(400).json({
        message: "Validation failed.",
        errors
      });
    }

    const match = addMatch(cleanData(req.body));
    res.status(201).json(match);
  } catch (error) {
    next(error);
  }
}

export function updateMatchController(req, res, next) {
  try {
    const errors = validateMatch(req.body);

    if (errors.length) {
      return res.status(400).json({
        message: "Validation failed.",
        errors
      });
    }

    const match = editMatch(req.params.id, cleanData(req.body));

    if (!match) {
      return res.status(404).json({ message: "Match not found." });
    }

    res.status(200).json(match);
  } catch (error) {
    next(error);
  }
}

export function deleteMatchController(req, res, next) {
  try {
    const deleted = removeMatch(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Match not found." });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
