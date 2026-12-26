import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

const schema = a.schema({
  QuoteRequest: a
    .model({
      customerName: a.string().required(),
      customerContact: a.string().required(),
      jobDescription: a.string().required(),
      serviceType: a.string().required(),
      quoteLow: a.integer().required(),
      quoteHigh: a.integer().required(),
      lineItemsJson: a.string().required(),
      status: a.enum(["new", "quoted", "booked", "done"]),
      bookedDate: a.date(),
      bookedTime: a.string(),
    })
    .authorization((allow) => [
      allow.guest().to(["create"]),
      allow.authenticated().to(["read", "update", "delete"]),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: "identityPool" },
});
