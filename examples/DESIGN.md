# Visual direction

These briefs keep the demos deliberately different. Each product has its own type pairing, accent, and working view.

## 1. Southline operations dashboard

Product / audience: dispatch leads at a regional parcel carrier.
Profile: restrained / dense / minimal.

```
Colors:
  surface  #f3f5f7
  ink      #1b242c
  muted    #5c6770
  border   #d5dbe1
  accent   #2455cf
  danger   #b42318

Type:
  display/body: IBM Plex Sans
  mono:         system monospace (shipment IDs)

Layout: navy status rail; shipments table first; volume line chart second.
        The rail collapses into a toolbar under 980px.
Domain detail: shipment IDs in system monospace; delayed count filters the table.
```

Hierarchy:
1. Shipments table
2. Delayed filter (actionable count)
3. Parcels scanned line chart

Layout spec:

```
[Southline]     Shipments                    Search    Export shipments
 All
 Delayed 3
 On route
 Delivered

table: ID | Destination | Route | Driver | ETA | Status | >
click row -> detail panel
Show more

Parcels scanned          [Day] [Week] [Month]
line chart, type=linear, square marks
```

## 2. Morrow research assistant

Product / audience: operations teams reviewing vendor renewals with an AI copilot.
Profile: balanced / comfortable / subtle.

```
Colors:
  surface  #ffffff
  ink      #1e2430
  muted    #5e6774
  border   #dbe2dc
  accent   #265b48
  warning  #9a3412

Type:
  body: Source Sans 3

Layout: conversation list, central thread, review panel.
        On narrow screens the review panel becomes a disclosure.
Domain detail: human approval before a counter-offer is sent.
```

Hierarchy:
1. Conversation thread
2. Approval actions
3. Renewal facts and source files

## 3. Clayhouse workshop landing page

Product / audience: people booking small-group weekend pottery classes.
Profile: experimental / spacious / expressive.

```
Colors:
  oat    #faf7ef
  umber  #2a211c
  clay   #9c4330
  chalk  #fbf6ee
  olive  #4a5538

Type:
  display: Libre Caslon Text
  body:    Source Sans 3

Layout: split headline and stoneware photograph, then the workshop list.
        Visit details follow. Booking happens in one dialog.
Domain detail: workshop dates, remaining seats, and class length.
```

Hierarchy:
1. Upcoming workshops
2. Book a class
3. Studio address and hours

The three directions use different accents, density, type pairings, and layout skeletons so the examples do not collapse into one dashboard template.
