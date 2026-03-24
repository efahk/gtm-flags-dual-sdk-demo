# GTM Flags Prototype

This Todo application serves as a very simple proof of concept for a scenario where a Google Tag Manager (GTM) instance is used to already instrument an application,
but the customer would like to setup a second explicit Mixpanel instance to handle feature flagging.

NOTE: It'll be possible to use feature flags with the main GTM instance, if desired, after we push an update to the Mixpanel GTM tag.

This app initializes Mixpanel twice:
    1) If the GTM integration is setup, the first SDK is initialized and injected by GTM. How events are tracked to Mixpanel depends on how exactly the customer configured the Mixpanel GTM template. In the example I used to test out this demo, all events that are written to `window.dataLayer` get picked up and tracked to the Mixpanel project.
        - The raw mixpanel instance loaded from the Mixpanel CDN can be referenced using `window.mixpanel`.

    2) The second SDK instance is imported from the `mixpanel-browser` npm package. If the second SDK instance is initialized after the first one is, whatever the anonymous `distinct_id` created by the first SDK is and saved to the cookie `mp_<token>_mixpanel` will be used by the second SDK as well. If the persistence for the configured SDK is instead `localStorage`, then the second SDK should also be configured to use `localStorage` persistence. 

The second SDK can be used for feature flagging independently of the first one. By default the SDK will track exposure events for feature flag assignments when methods like `mixpanel.flags.get_variant_value` or similar are invoked, even if there are opt-in/out restrictions on the first SDK.

When the user is logged in, `identify()` needs to be explicitly called on the second SDK with the user ID.

## How to run

1) Configure .env with your own GTM container ID and mixpanel project token

2) npm run dev

## Testing

- Via console, `window.mixpanel` should be available, representing the first SDK and the second SDK to `window.mixpanel_flags`
- You can call `window.mixpanel.get_distinct_id()` and `window.mixpanel_flags.get_distinct_id()` to verify that the events are going to be tracked with the same distinct ID at a given point in time.




