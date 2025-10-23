import { Meteor } from 'meteor/meteor';
import { LinksCollection } from '/imports/api/links';
import graph from '@microsoft/microsoft-graph-client';


export const client = graph.Client.init({
  authProvider: async (done) => {
    try {
      done(null, 'foo');
    } catch (error) {
      done(error, null);
    }
  }
});

Meteor.startup(async () => {
  // We publish the entire Links collection to all clients.
  // In order to be fetched in real-time to the clients
  Meteor.publish("links", function () {
    return LinksCollection.find();
  });
});
