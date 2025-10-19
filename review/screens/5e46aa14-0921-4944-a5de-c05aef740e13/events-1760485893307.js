jQuery("#simulation")
  .on("click", ".s-5e46aa14-0921-4944-a5de-c05aef740e13 .click", function(event, data) {
    var jEvent, jFirer, cases;
    if(jimUtil.isAlternateModeActive()) return;
    if(data === undefined) { data = event; }
    jEvent = jimEvent(event);
    event.data = data;
    jFirer = jEvent.getEventFirer();
    if(jFirer.is("#s-Rectangle_18")) {
      cases = [
        {
          "blocks": [
            {
              "actions": [
                {
                  "action": "jimChangeStyle",
                  "parameter": [ {
                    "target": [ "#s-5e46aa14-0921-4944-a5de-c05aef740e13 #s-Rectangle_18 > .borderLayer" ],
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
    } else if(jFirer.is("#s-Rectangle_1")) {
      cases = [
        {
          "blocks": [
            {
              "actions": [
                {
                  "action": "jimChangeStyle",
                  "parameter": [ {
                    "target": [ "#s-5e46aa14-0921-4944-a5de-c05aef740e13 #s-Rectangle_1 > .borderLayer" ],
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