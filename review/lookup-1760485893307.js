(function(window, undefined) {
  var dictionary = {
    "3a0dd6fd-5706-4ee3-bab2-2876cd8a6880": "Home (After wandering)",
    "32ad6aa5-9684-496c-84b7-4fce689225e1": "Setting Safe Zones",
    "da1d8ae4-5881-4c19-8b12-5a62c18ff0c7": "Onboarding (Other)",
    "5dd3aa77-a424-4d37-be86-e3b2a13745e8": "Wandering Notification",
    "20e786d0-2867-43fb-819c-f07fd3127c02": "Onboarding Q1 (Location Data Visibility, Other)",
    "c808258f-9a5f-43c8-b257-16a7e9b3c8a9": "Onboarding Q3 (Location Logs Visbility)",
    "da94d58c-fc11-4ace-b794-efee7ecb961d": "EHR Functionalities",
    "0c8122b0-6302-4e7a-97eb-e3e4c446ac99": "Onboarding Q2 (Location Event Visibility, Other)",
    "5e46aa14-0921-4944-a5de-c05aef740e13": "Onboarding Q1 (Location Data Visibility)",
    "42650405-a318-452d-9e7e-097d7049f547": "Onboarding Q4 (Emergency Tracking)",
    "b8ecefe1-8abe-4d95-bd48-8237d41cb027": "Onboarding Introduction Screen",
    "92619270-8f17-4584-ad0e-6e9a46861793": "Home (No wandering)",
    "315c7cf3-e436-4d57-a8bf-34785a6c14cc": "Onboarding Q3 (Location Logs Visibility, Other)",
    "b197e387-409d-4a6e-9bc7-5a35f11c218c": "Wandering Map",
    "d0f801ae-9164-4565-b6a6-0dea5567a59f": "Home (Wandering)",
    "824c3f9c-33af-468f-9184-53ef89c8a25c": "Provider Connection Established",
    "d12245cc-1680-458d-89dd-4f0d7fb22724": "Welcome Screen",
    "ccf0644b-0772-44b3-a6df-35d26d247cb8": "Connecting to Provider",
    "42b092ca-d617-44fa-9526-5dd1559af285": "Onboarding Complete",
    "791255c6-5ac4-4492-8e61-79a7dd393d47": "Onboarding Q2 (Location Event Visibility)",
    "f39803f7-df02-4169-93eb-7547fb8c961a": "Template 1",
    "bb8abf58-f55e-472d-af05-a7d1bb0cc014": "Board 1"
  };

  var uriRE = /^(\/#)?(screens|templates|masters|scenarios)\/(.*)(\.html)?/;
  window.lookUpURL = function(fragment) {
    var matches = uriRE.exec(fragment || "") || [],
        folder = matches[2] || "",
        canvas = matches[3] || "",
        name, url;
    if(dictionary.hasOwnProperty(canvas)) { /* search by name */
      url = folder + "/" + canvas;
    }
    return url;
  };

  window.lookUpName = function(fragment) {
    var matches = uriRE.exec(fragment || "") || [],
        folder = matches[2] || "",
        canvas = matches[3] || "",
        name, canvasName;
    if(dictionary.hasOwnProperty(canvas)) { /* search by name */
      canvasName = dictionary[canvas];
    }
    return canvasName;
  };
})(window);