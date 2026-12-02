"use strict";

(() => {
  const data = window.ATLAS_HOME_DATA;
  if (!data) throw new Error("The home index data did not load.");
  window.people = data.people;
  window.researchPlaceNames = data.researchPlaceNames || {};
  window.placeStudyGuides = data.placeStudyGuides || {};
  for (const [id, place] of Object.entries(data.places || {})) {
    if (!Object.hasOwn(places, id)) places[id] = place;
  }
  for (const [id, era] of Object.entries(data.eras || {})) {
    if (!Object.hasOwn(eras, id)) eras[id] = era;
  }
  for (const [id, reading] of Object.entries(data.parallelReadings || {})) {
    if (!Object.hasOwn(parallelReadings, id)) parallelReadings[id] = reading;
  }

  window.researchConnections = {};
  window.researchDocuments = [];
  window.visualDocuments = [];
  window.visualDocumentsById = {};
  window.documentBySource = {};
  window.itineraryMaps = {};
  window.itineraryStories = {};
  window.coronelliViews = {};
  window.furlanettoViews = {};
  window.mapComparisons = {};
  window.atlasVideosByRoute = {};
})();
