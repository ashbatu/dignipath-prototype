jQuery("#simulation")
  .on("click", ".s-42650405-a318-452d-9e7e-097d7049f547 .click", function(event, data) {
    var jEvent, jFirer, cases;
    if(jimUtil.isAlternateModeActive()) return;
    if(data === undefined) { data = event; }
    jEvent = jimEvent(event);
    event.data = data;
    jFirer = jEvent.getEventFirer();
    if(jFirer.is("#s-Rectangle_1")) {
      cases = [
        {
          "blocks": [
            {
              "actions": [
                {
                  "action": "jimChangeStyle",
                  "parameter": [ {
                    "target": [ "#s-42650405-a318-452d-9e7e-097d7049f547 #s-Rectangle_1 > .borderLayer" ],
                    "attributes": {
                      "border-top-width": "2.0px",
                      "border-right-width": "2.0px",
                      "border-bottom-width": "2.0px",
                      "border-left-width": "2.0px"
                    }
                  } ],
                  "exectype": "serial",
                  "delay": 0
                }
              ]
            }
          ],
          "exectype": "serial",
          "delay": 0
        }
      ];
      jEvent.launchCases(cases);
    } else if(jFirer.is("#s-Rectangle_2")) {
      cases = [
        {
          "blocks": [
            {
              "actions": [
                {
                  "action": "jimChangeStyle",
                  "parameter": [ {
                    "target": [ "#s-42650405-a318-452d-9e7e-097d7049f547 #s-Rectangle_2 > .borderLayer" ],
                    "attributes": {
                      "border-top-width": "2.0px",
                      "border-right-width": "2.0px",
                      "border-bottom-width": "2.0px",
                      "border-left-width": "2.0px"
                    }
                  } ],
                  "exectype": "serial",
                  "delay": 0
                }
              ]
            }
          ],
          "exectype": "serial",
          "delay": 0
        }
      ];
      jEvent.launchCases(cases);
    }
  });