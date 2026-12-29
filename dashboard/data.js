// Gotong — operator dashboard: synthetic demo data.
// Every name, unit and reading here is invented. No real person is described.
//
// Conventions used throughout:
//   trend30 / trendAll   -3..+3. NEGATIVE = declining, POSITIVE = improving, 0 = steady.
//                        Derived from declineIndex: the 30-day and 90-day change in that
//                        score, bucketed (>=30 -> 3, >=16 -> 2, >=6 -> 1).
//   declineIndex         90 daily points, 0-100 composite risk. RISING = getting worse.
//   metrics[].series     28 daily points, smoothed (3-day rolling figure), oldest first.
//   metrics[].median/mad That senior's OWN baseline and their own day-to-day spread,
//                        taken from the quiet stretch before any recent change — never a
//                        population norm. current === series[27].
//   evidence[].weight    1.0 strongest .. 0.4 weakest, so a reason can be taken apart.
//   confidence           How sure we are, 0-100. confidenceLimiter says what holds it back.
//
// Written for a care operator to read aloud, so: no medical language, no guesses at
// causes, and every comparison is against the senior's own usual figures.

export const META = {
  subRegion: "Bukit Panjang",
  operatorName: "Grace Teo",
  enrolled: 1184,
  asOf: "Tue 29 Dec 2026, 9:05 am",
  dataFreshMinutes: 4,
  alertLoadToday: 7,
  alertLoad14dAvg: 5.4
};

export const SENIORS = [
  {
    id: "S-01",
    name: "Mdm Fatimah binte Rahman",
    unit: "#08-112",
    block: "Blk 164 Petir Road",
    age: 83,
    urgency: "critical",
    urgencyLabel: "Dispatch now",
    confidence: 92,
    confidenceLimiter: null,
    trend30: -3,
    trendAll: -3,
    trendLabel30: "declining",
    trendLabelAll: "declining",
    weeksInTrend: 2,
    reason: "Up to 4 bathroom trips a night for three nights running, against her usual 1.2, and her longest sleep is down from 5.3 to 2.6 hours.",
    evidence: [
      {
        source: "Sensor",
        weight: 1,
        detail: "Four bathroom trips between midnight and 6am for three nights running; she normally makes one.",
        at: "29 Dec, 6:40 am"
      },
      {
        source: "Sensor",
        weight: 0.9,
        detail: "Longest unbroken sleep has fallen from about 5.3 hours to 2.6 over the past ten days.",
        at: "29 Dec, 6:40 am"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "She told the agent she feels wobbly when she stands up at night and has been holding the wall.",
        at: "28 Dec, 8:35 pm"
      },
      {
        source: "Visit",
        weight: 0.6,
        detail: "Volunteer noted on 10 Dec that she was using furniture for support around the flat.",
        at: "10 Dec"
      }
    ],
    lastContact: "6 hr ago",
    lastContactHours: 6,
    dataStale: false,
    agentCase: {
      pathway: "At-home health check-up",
      stage: "Consented",
      stageIndex: 2,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "26 Dec",
      lastStep: "She has agreed to a home check-up; it needs an operator to book it.",
      outcome: null
    },
    agentRequest: {
      ask: "Book a nurse home visit today",
      rationale: "She has already said yes to a check-up, and her nights have got worse three nights in a row.",
      options: ["Approve — book today", "Change to a phone check first", "Decline"]
    },
    agentHistory: [
      {
        at: "29 Dec, 6:42 am",
        actor: "System",
        action: "Moved her to the top of the queue after a third bad night",
        outcome: "Waiting for an operator"
      },
      {
        at: "29 Dec, 6:40 am",
        actor: "Sensor",
        action: "Logged her fourth bathroom trip before dawn",
        outcome: "Flagged"
      },
      {
        at: "28 Dec, 8:35 pm",
        actor: "Agent",
        action: "Asked how she has been sleeping this week",
        outcome: "She said she keeps waking and feels wobbly standing up"
      },
      {
        at: "27 Dec, 7:10 pm",
        actor: "Agent",
        action: "Offered a home check-up and explained who would come",
        outcome: "She agreed and asked for a morning slot"
      },
      {
        at: "26 Dec, 9:05 am",
        actor: "Agent",
        action: "Started a check-up pathway after two unsettled nights",
        outcome: "Opened"
      },
      {
        at: "10 Dec, 3:20 pm",
        actor: "Operator",
        action: "Logged a volunteer visit note about her steadiness",
        outcome: "Recorded"
      }
    ],
    metrics: [
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 1.2,
        mad: 0.2,
        current: 4,
        series: [1.2, 1.2, 1.3, 1.3, 1.5, 1.2, 0.8, 1.2, 1.3, 1.2, 1.2, 1.5, 1.1, 1.4, 1.4, 0.9, 0.9, 1, 1.1, 1.4, 1.9, 1.8, 2.5, 2.8, 3, 3.7, 4, 4],
        worseDirection: "up"
      },
      {
        name: "Longest stretch asleep",
        unit: "hours",
        median: 5.3,
        mad: 0.2,
        current: 2.6,
        series: [5, 4.8, 5.3, 5.6, 4.9, 4.8, 5.4, 5.3, 5.2, 5.4, 4.8, 5.6, 5, 5.2, 5.4, 5.3, 5.2, 5.5, 5.6, 4.7, 4.4, 4.7, 3.9, 3.7, 3.2, 2.8, 2.8, 2.6],
        worseDirection: "down"
      },
      {
        name: "Restless spells in bed",
        unit: "per night",
        median: 3,
        mad: 1,
        current: 9,
        series: [3, 3, 2, 2, 2, 2, 2, 3, 3, 4, 3, 4, 3, 2, 3, 3, 3, 3, 2, 4, 4, 5, 5, 6, 7, 7, 8, 9],
        worseDirection: "up"
      }
    ],
    declineIndex: [28, 31, 31, 31, 30, 32, 31, 33, 30, 29, 31, 33, 31, 34, 32, 30, 30, 32, 30, 31, 34, 32, 31, 34, 31, 34, 32, 34, 36, 34, 36, 37, 35, 33, 33, 33, 35, 33, 36, 34, 34, 34, 39, 37, 36, 40, 38, 40, 38, 40, 43, 39, 40, 42, 44, 42, 42, 45, 42, 47, 46, 47, 47, 50, 48, 49, 49, 51, 53, 54, 52, 53, 57, 56, 60, 62, 63, 63, 66, 68, 70, 72, 71, 76, 77, 78, 80, 81, 81, 84]
  },
  {
    id: "S-02",
    name: "Mr Lim Kah Meng",
    unit: "#04-233",
    block: "Blk 211 Pending Road",
    age: 78,
    urgency: "high",
    urgencyLabel: "Contact today",
    confidence: 61,
    confidenceLimiter: "Bed node silent since 25 Dec",
    trend30: -2,
    trendAll: -2,
    trendLabel30: "declining",
    trendLabelAll: "declining",
    weeksInTrend: 3,
    reason: "No word from him in four days: his bed sensor went quiet on 25 Dec and he has left three messages unanswered.",
    evidence: [
      {
        source: "Sensor",
        weight: 1,
        detail: "Bed node has sent nothing since 25 Dec, so we cannot tell whether he is sleeping at home.",
        at: "25 Dec, 11:48 pm"
      },
      {
        source: "Sensor",
        weight: 0.9,
        detail: "Bathroom trips have dropped from about 5.3 a day to 2, which is low for him.",
        at: "29 Dec, 7:15 am"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "Three friendly messages on WhatsApp since 26 Dec, all unread.",
        at: "28 Dec, 6:00 pm"
      },
      {
        source: "Family",
        weight: 0.4,
        detail: "His daughter mentioned in November that he sometimes stays a few nights at his son’s place.",
        at: "14 Nov"
      }
    ],
    lastContact: "4 days ago",
    lastContactHours: 97,
    dataStale: true,
    agentCase: {
      pathway: "Befriending",
      stage: "Offered",
      stageIndex: 1,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "08 Dec",
      lastStep: "He was offered a regular befriender but has not answered since 24 Dec.",
      outcome: "stalled"
    },
    agentRequest: {
      ask: "Send someone to knock on his door today",
      rationale: "Nothing has been heard from him for four days and his bed sensor is down, so we cannot tell whether he is simply away.",
      options: ["Approve — door knock today", "Call his daughter first", "Decline"]
    },
    agentHistory: [
      { at: "28 Dec, 6:00 pm", actor: "Agent", action: "Sent a third check-in message", outcome: "Still unread" },
      {
        at: "27 Dec, 1:30 pm",
        actor: "Agent",
        action: "Sent a second message asking if he is at home",
        outcome: "Unread"
      },
      {
        at: "26 Dec, 10:15 am",
        actor: "Agent",
        action: "Asked whether everything is alright after the bed sensor went quiet",
        outcome: "Unread"
      },
      {
        at: "25 Dec, 11:48 pm",
        actor: "Sensor",
        action: "Last heartbeat from his bed node",
        outcome: "Nothing since"
      },
      {
        at: "24 Dec, 9:40 am",
        actor: "Agent",
        action: "Offered him a weekly befriender",
        outcome: "He said he would think about it"
      },
      {
        at: "08 Dec, 2:05 pm",
        actor: "Agent",
        action: "Opened a befriending pathway after he said the flat felt quiet",
        outcome: "Opened"
      }
    ],
    metrics: [
      {
        name: "Daytime bathroom visits",
        unit: "per day",
        median: 5.3,
        mad: 0.2,
        current: 2,
        series: [5.3, 5.3, 5.1, 5.3, 5.4, 5.9, 5.8, 5.2, 5.3, 5.7, 5, 5.2, 5.5, 5.2, 4.9, 5.9, 5, 5.2, 5.2, 3.9, 4.2, 3.5, 3.6, 3.2, 2.4, 2.8, 2.7, 2],
        worseDirection: "down"
      },
      {
        name: "Replies to the agent",
        unit: "per week",
        median: 4,
        mad: 1,
        current: 0,
        series: [4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 2, 2, 2, 1, 0, 1, 0],
        worseDirection: "down"
      }
    ],
    declineIndex: [43, 42, 43, 44, 43, 42, 41, 42, 40, 38, 39, 41, 40, 40, 39, 40, 37, 38, 35, 37, 38, 38, 36, 36, 38, 37, 34, 36, 33, 35, 33, 32, 34, 33, 37, 33, 35, 37, 34, 36, 36, 36, 34, 38, 37, 38, 36, 36, 39, 37, 40, 40, 38, 41, 41, 38, 40, 38, 39, 38, 42, 41, 41, 43, 41, 44, 47, 47, 47, 49, 50, 48, 52, 52, 51, 55, 55, 54, 55, 55, 57, 58, 61, 61, 63, 62, 65, 66, 63, 66]
  },
  {
    id: "S-03",
    name: "Mdm Kamala Devi Subramaniam",
    unit: "#11-07",
    block: "Blk 406 Fajar Road",
    age: 86,
    urgency: "high",
    urgencyLabel: "Contact today",
    confidence: 81,
    confidenceLimiter: "Door sensor unreliable since 22 Dec",
    trend30: -2,
    trendAll: -2,
    trendLabel30: "declining",
    trendLabelAll: "declining",
    weeksInTrend: 4,
    reason: "She missed two meal deliveries this week and is unsettled at night — 7 restless spells a night against her usual 2.",
    evidence: [
      {
        source: "Partner",
        weight: 0.9,
        detail: "Meal partner marked 23 and 27 Dec as no answer at the door, both late afternoon.",
        at: "27 Dec, 5:20 pm"
      },
      {
        source: "Sensor",
        weight: 1,
        detail: "Restless spells in bed are up from about 2 a night to 7 over the past fortnight.",
        at: "29 Dec, 7:02 am"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "She told the agent she naps in the afternoon and does not always hear the door.",
        at: "28 Dec, 8:10 pm"
      },
      {
        source: "Sensor",
        weight: 0.6,
        detail: "Night bathroom trips have crept from under 1 to 2, in step with the restlessness.",
        at: "29 Dec, 7:02 am"
      }
    ],
    lastContact: "11 hr ago",
    lastContactHours: 11,
    dataStale: false,
    agentCase: {
      pathway: "Meal delivery",
      stage: "Delivered",
      stageIndex: 5,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "02 Nov",
      lastStep: "Meals are running, but two in a row were left undelivered.",
      outcome: "stalled"
    },
    agentRequest: {
      ask: "Ask the meal partner to switch her to a morning drop-off",
      rationale: "Both missed deliveries were in the late afternoon, when she tells us she naps.",
      options: ["Approve", "Call her first", "Decline"]
    },
    agentHistory: [
      {
        at: "28 Dec, 8:10 pm",
        actor: "Agent",
        action: "Asked her about the two missed meals",
        outcome: "She said she naps and misses the door"
      },
      {
        at: "27 Dec, 5:20 pm",
        actor: "Partner",
        action: "Logged a second no-answer delivery",
        outcome: "Meal returned"
      },
      {
        at: "27 Dec, 7:02 am",
        actor: "Sensor",
        action: "Flagged a fourth unsettled night in a row",
        outcome: "Raised to the operator queue"
      },
      { at: "23 Dec, 4:55 pm", actor: "Partner", action: "Logged a no-answer delivery", outcome: "Meal returned" },
      { at: "08 Nov, 11:00 am", actor: "Agent", action: "Confirmed daily meals had started", outcome: "Delivered" },
      { at: "04 Nov, 10:20 am", actor: "Operator", action: "Referred her to the meal partner", outcome: "Accepted" },
      {
        at: "02 Nov, 9:30 am",
        actor: "Agent",
        action: "Offered meal delivery after she said cooking had become tiring",
        outcome: "She consented"
      }
    ],
    metrics: [
      {
        name: "Restless spells in bed",
        unit: "per night",
        median: 2,
        mad: 1,
        current: 7,
        series: [2, 3, 2, 1, 2, 2, 1, 3, 3, 2, 2, 2, 2, 2, 2, 2, 3, 4, 4, 4, 5, 5, 6, 6, 7, 7, 7, 7],
        worseDirection: "up"
      },
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 0.8,
        mad: 0.2,
        current: 2,
        series: [0.7, 1.1, 0.6, 1.1, 0.9, 0.8, 0.4, 0.9, 1.1, 1.1, 0.6, 0.4, 0.5, 1, 0.8, 0.6, 0.6, 0.7, 1.2, 1.2, 1.1, 1.4, 1.2, 1.9, 2, 1.6, 1.7, 2],
        worseDirection: "up"
      },
      {
        name: "Meals accepted",
        unit: "per week",
        median: 7,
        mad: 1,
        current: 5,
        series: [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 6, 7, 6, 6, 6, 6, 5],
        worseDirection: "down"
      }
    ],
    declineIndex: [46, 49, 45, 49, 46, 46, 47, 45, 49, 46, 45, 46, 47, 48, 47, 46, 48, 49, 50, 49, 50, 49, 49, 49, 48, 47, 47, 51, 47, 51, 49, 49, 48, 51, 50, 48, 49, 48, 52, 51, 52, 51, 49, 49, 50, 50, 50, 50, 52, 54, 54, 51, 52, 53, 53, 53, 51, 53, 54, 55, 54, 55, 56, 56, 56, 58, 56, 56, 58, 58, 61, 60, 61, 63, 62, 63, 66, 65, 67, 64, 67, 69, 65, 68, 67, 71, 70, 73, 71, 72]
  },
  {
    id: "S-04",
    name: "Mr Abdul Karim bin Yusof",
    unit: "#03-45",
    block: "Blk 537 Jelapang Road",
    age: 79,
    urgency: "medium",
    urgencyLabel: "Visit this week",
    confidence: 44,
    confidenceLimiter: "Only 19 days of baseline in this flat",
    trend30: -1,
    trendAll: -1,
    trendLabel30: "slowly declining",
    trendLabelAll: "slowly declining",
    weeksInTrend: 2,
    reason: "He is up twice most nights now, against the 0.8 a night we have seen since he moved in — but 19 days is thin ground to judge him on.",
    evidence: [
      {
        source: "Sensor",
        weight: 0.9,
        detail: "Night bathroom trips have gone from about 1 to 2 over the past week.",
        at: "29 Dec, 6:55 am"
      },
      {
        source: "Sensor",
        weight: 0.6,
        detail: "He moved into this flat on 10 Dec, so anything before then is from his old home and cannot be compared.",
        at: "10 Dec"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "He told the agent he is still getting used to the new bathroom and leaves the light on at night.",
        at: "28 Dec, 11:10 am"
      }
    ],
    lastContact: "1 day ago",
    lastContactHours: 22,
    dataStale: false,
    agentCase: {
      pathway: "At-home health check-up",
      stage: "Identified",
      stageIndex: 0,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "27 Dec",
      lastStep: "Flagged for a look; the agent has not offered him anything yet.",
      outcome: null
    },
    agentRequest: null,
    agentHistory: [
      {
        at: "28 Dec, 11:10 am",
        actor: "Agent",
        action: "Asked him how he is settling into the new flat",
        outcome: "He said he is fine but the bathroom is further away"
      },
      {
        at: "27 Dec, 8:30 am",
        actor: "System",
        action: "Opened a watch on him after four broken nights",
        outcome: "Identified"
      },
      { at: "22 Dec, 9:00 am", actor: "Agent", action: "Sent a weekly hello", outcome: "He replied the same day" },
      {
        at: "11 Dec, 2:40 pm",
        actor: "Operator",
        action: "Confirmed both nodes were working in the new flat",
        outcome: "Baseline restarted"
      },
      {
        at: "10 Dec, 10:00 am",
        actor: "System",
        action: "Logged his move to Blk 537 and reset his baseline",
        outcome: "Recorded"
      }
    ],
    metrics: [
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 0.8,
        mad: 0.2,
        current: 2,
        series: [1.2, 0.9, 1, 0.9, 1.2, 0.9, 1.3, 0.8, 0.5, 1.1, 1.2, 0.7, 0.8, 1.3, 0.8, 0.6, 0.7, 1.1, 1.2, 0.7, 0.7, 0.9, 0.6, 1, 1, 1.5, 1.6, 2],
        worseDirection: "up"
      },
      {
        name: "Longest stretch asleep",
        unit: "hours",
        median: 6,
        mad: 0.2,
        current: 4.8,
        series: [6.1, 6, 6.3, 6.2, 5.7, 6, 5.8, 6.1, 6.3, 6, 5.8, 6.3, 6.2, 5.8, 5.7, 6, 6.2, 6.1, 5.6, 6, 6.3, 5.6, 6.1, 5.3, 5.3, 4.9, 4.8, 4.8],
        worseDirection: "down"
      }
    ],
    declineIndex: [27, 27, 25, 22, 24, 21, 26, 24, 22, 22, 27, 25, 26, 25, 25, 27, 24, 27, 24, 25, 26, 22, 26, 23, 25, 26, 28, 23, 26, 28, 25, 23, 27, 26, 27, 27, 27, 23, 23, 25, 23, 23, 26, 27, 26, 24, 23, 28, 26, 28, 27, 23, 23, 23, 28, 23, 24, 23, 23, 25, 23, 28, 27, 29, 27, 25, 26, 26, 29, 26, 31, 32, 36, 37, 36, 38, 38, 36, 36, 38, 40, 38, 39, 36, 37, 36, 37, 40, 39, 40]
  },
  {
    id: "S-05",
    name: "Mdm Tan Siew Hoon",
    unit: "#09-88",
    block: "Blk 601 Senja Road",
    age: 81,
    urgency: "medium",
    urgencyLabel: "Visit this week",
    confidence: 58,
    confidenceLimiter: "Bathroom motion sensor may be dusty",
    trend30: -1,
    trendAll: -1,
    trendLabel30: "slowly declining",
    trendLabelAll: "slowly declining",
    weeksInTrend: 2,
    reason: "She is showering about 3 times a week against her usual 6 — but her bathroom sensor is sticking, so the drop may be the sensor.",
    evidence: [
      {
        source: "Sensor",
        weight: 0.9,
        detail: "Humidity spikes that mark a shower have gone from about 6 a week to 3.",
        at: "29 Dec, 7:30 am"
      },
      {
        source: "Sensor",
        weight: 0.6,
        detail: "Her bathroom motion sensor has reported the same value for three days, so some of this may be a dirty lens.",
        at: "29 Dec, 7:30 am"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "She told the agent the bathroom floor feels slippery and she has been washing at the sink.",
        at: "27 Dec, 4:45 pm"
      }
    ],
    lastContact: "2 days ago",
    lastContactHours: 51,
    dataStale: false,
    agentCase: {
      pathway: "Befriending",
      stage: "Referred",
      stageIndex: 3,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "15 Dec",
      lastStep: "Referred to the befriending team; waiting for them to pick it up.",
      outcome: null
    },
    agentRequest: {
      ask: "Send a volunteer round this week",
      rationale: "A visit would check on her and let us wipe the bathroom sensor, which has not moved in three days.",
      options: ["Approve", "Change to a phone check", "Decline"]
    },
    agentHistory: [
      {
        at: "27 Dec, 4:45 pm",
        actor: "Agent",
        action: "Asked why she has been washing at the sink",
        outcome: "She said the floor feels slippery"
      },
      {
        at: "26 Dec, 8:00 am",
        actor: "Sensor",
        action: "Reported a third day of unchanged motion readings",
        outcome: "Device queue notified"
      },
      {
        at: "20 Dec, 10:30 am",
        actor: "Operator",
        action: "Referred her to the befriending team",
        outcome: "Awaiting a volunteer"
      },
      {
        at: "17 Dec, 3:15 pm",
        actor: "Agent",
        action: "Explained what a befriender does and asked if she would like one",
        outcome: "She consented"
      },
      {
        at: "15 Dec, 9:45 am",
        actor: "Agent",
        action: "Opened a befriending pathway after she mentioned her neighbour had moved away",
        outcome: "Opened"
      }
    ],
    metrics: [
      {
        name: "Showers",
        unit: "per week",
        median: 6,
        mad: 1,
        current: 3,
        series: [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5, 4, 4, 4, 3, 3],
        worseDirection: "down"
      },
      {
        name: "Bathroom visits",
        unit: "per day",
        median: 7.2,
        mad: 0.4,
        current: 7,
        series: [6.8, 6.5, 7.1, 7.7, 7.3, 7.2, 6.6, 6.9, 7.6, 7.4, 7.8, 7.4, 7.6, 7, 6.5, 7.6, 6.5, 7.3, 6.7, 7.1, 7.9, 7.4, 6.7, 6.4, 7.7, 7.4, 7.6, 7],
        worseDirection: "down"
      }
    ],
    declineIndex: [30, 31, 34, 33, 33, 31, 34, 34, 32, 31, 34, 32, 32, 31, 34, 34, 34, 34, 34, 34, 32, 33, 30, 32, 30, 33, 31, 32, 34, 34, 31, 31, 30, 30, 33, 31, 32, 30, 34, 33, 31, 34, 31, 34, 33, 33, 30, 33, 31, 33, 32, 32, 32, 30, 34, 31, 31, 33, 33, 35, 33, 34, 37, 37, 36, 35, 35, 36, 40, 38, 39, 37, 36, 41, 38, 39, 39, 41, 42, 38, 40, 44, 39, 40, 40, 41, 45, 43, 44, 44]
  },
  {
    id: "S-06",
    name: "Mr Joseph Pereira",
    unit: "#05-301",
    block: "Blk 268 Bangkit Road",
    age: 84,
    urgency: "medium",
    urgencyLabel: "Visit this week",
    confidence: 69,
    confidenceLimiter: null,
    trend30: -1,
    trendAll: -2,
    trendLabel30: "slowly declining",
    trendLabelAll: "declining",
    weeksInTrend: 5,
    reason: "He is taking 9.2 minutes over a bathroom visit against his usual 5.1, and has not logged a physio session for two weeks.",
    evidence: [
      {
        source: "Sensor",
        weight: 1,
        detail: "Average time in the bathroom has climbed from 5.1 minutes to 9.2 across five weeks.",
        at: "29 Dec, 7:20 am"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "He told the agent his knees have been stiff and the exercises feel like too much.",
        at: "28 Dec, 10:05 am"
      },
      {
        source: "Partner",
        weight: 0.6,
        detail: "Clinic has his referral and will call him in the first week of January.",
        at: "19 Dec"
      }
    ],
    lastContact: "1 day ago",
    lastContactHours: 29,
    dataStale: false,
    agentCase: {
      pathway: "Physiotherapy referral",
      stage: "Acknowledged",
      stageIndex: 4,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "24 Nov",
      lastStep: "Clinic has acknowledged the referral and will call him in January.",
      outcome: null
    },
    agentRequest: null,
    agentHistory: [
      {
        at: "28 Dec, 10:05 am",
        actor: "Agent",
        action: "Checked whether he has been doing his exercises",
        outcome: "He said his knees are stiff"
      },
      {
        at: "19 Dec, 4:30 pm",
        actor: "Partner",
        action: "Clinic acknowledged the referral",
        outcome: "Appointment to be offered in January"
      },
      {
        at: "09 Dec, 11:15 am",
        actor: "Operator",
        action: "Sent the referral to the physiotherapy clinic",
        outcome: "Referred"
      },
      {
        at: "02 Dec, 9:50 am",
        actor: "Agent",
        action: "Asked if he would see a physiotherapist about his knees",
        outcome: "He consented"
      },
      {
        at: "26 Nov, 3:00 pm",
        actor: "Agent",
        action: "Offered him a physiotherapy referral",
        outcome: "He asked what it would cost"
      },
      {
        at: "24 Nov, 8:40 am",
        actor: "Sensor",
        action: "Flagged longer bathroom visits over three weeks",
        outcome: "Opened"
      }
    ],
    metrics: [
      {
        name: "Time per bathroom visit",
        unit: "minutes",
        median: 5.1,
        mad: 0.2,
        current: 9.2,
        series: [5.1, 5.2, 5.5, 5.3, 4.5, 4.6, 5.1, 4.9, 4.9, 5, 5.3, 5.2, 5.3, 5.2, 5.8, 5.7, 6.5, 6.4, 6.7, 7.4, 7.8, 7.7, 8.4, 7.7, 7.8, 8.2, 9.5, 9.2],
        worseDirection: "up"
      },
      {
        name: "Physio sessions logged",
        unit: "per week",
        median: 3,
        mad: 1,
        current: 0,
        series: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 0, 1, 0],
        worseDirection: "down"
      }
    ],
    declineIndex: [29, 31, 28, 32, 29, 31, 32, 32, 29, 29, 32, 34, 30, 31, 30, 32, 32, 33, 34, 33, 30, 33, 31, 31, 31, 32, 32, 35, 34, 32, 33, 33, 36, 34, 33, 33, 34, 33, 32, 34, 36, 36, 38, 34, 38, 36, 38, 36, 37, 35, 39, 39, 39, 40, 40, 39, 40, 39, 40, 40, 40, 41, 41, 39, 42, 40, 41, 43, 43, 42, 43, 43, 44, 47, 45, 45, 44, 45, 50, 48, 46, 50, 49, 49, 49, 52, 48, 53, 50, 52]
  },
  {
    id: "S-07",
    name: "Mdm Noorain binte Hassan",
    unit: "#12-220",
    block: "Blk 164 Petir Road",
    age: 76,
    urgency: "low",
    urgencyLabel: "Next review",
    confidence: 85,
    confidenceLimiter: null,
    trend30: 0,
    trendAll: 0,
    trendLabel30: "stable",
    trendLabelAll: "stable",
    weeksInTrend: 9,
    reason: "Nothing has shifted for her in nine weeks — same nights, same trips. The only job due is a battery swap on her bed sensor.",
    evidence: [
      {
        source: "Sensor",
        weight: 0.9,
        detail: "Her nights and bathroom trips have stayed within her usual range for nine weeks.",
        at: "29 Dec, 7:05 am"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "She replied to the weekly hello on 26 Dec and said she was off to her daughter’s for lunch.",
        at: "26 Dec, 10:20 am"
      }
    ],
    lastContact: "3 days ago",
    lastContactHours: 74,
    dataStale: false,
    agentCase: null,
    agentRequest: null,
    agentHistory: [
      {
        at: "29 Dec, 7:05 am",
        actor: "Sensor",
        action: "Reported her bed node battery at 14%",
        outcome: "Added to the device queue"
      },
      {
        at: "26 Dec, 10:20 am",
        actor: "Agent",
        action: "Sent the weekly hello",
        outcome: "She replied that she was off to her daughter’s"
      },
      {
        at: "19 Dec, 10:15 am",
        actor: "Agent",
        action: "Sent the weekly hello",
        outcome: "She replied the same morning"
      },
      {
        at: "12 Dec, 10:10 am",
        actor: "Agent",
        action: "Sent the weekly hello",
        outcome: "She replied the same morning"
      },
      {
        at: "02 Dec, 2:30 pm",
        actor: "Operator",
        action: "Closed her last review with no action needed",
        outcome: "Recorded"
      }
    ],
    metrics: [
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 1,
        mad: 0.2,
        current: 1,
        series: [1.2, 0.7, 1.1, 1.2, 1, 0.7, 0.7, 1.2, 0.8, 0.9, 1.4, 1.2, 1, 1, 1.3, 1, 1.4, 1, 1.2, 1, 1.2, 0.6, 1.1, 1.1, 0.6, 0.6, 0.8, 1],
        worseDirection: "up"
      },
      {
        name: "Longest stretch asleep",
        unit: "hours",
        median: 6,
        mad: 0.2,
        current: 6,
        series: [5.8, 5.8, 5.9, 5.8, 5.7, 5.9, 6.4, 6.5, 6.4, 5.9, 6.2, 5.8, 5.7, 6.3, 5.8, 6.1, 6.1, 6.3, 6.2, 6, 5.8, 6.2, 5.8, 6.2, 5.6, 5.8, 5.7, 6],
        worseDirection: "down"
      }
    ],
    declineIndex: [26, 23, 25, 24, 26, 23, 23, 25, 22, 23, 22, 24, 25, 24, 22, 23, 22, 24, 22, 23, 23, 25, 22, 24, 24, 22, 22, 23, 25, 25, 24, 25, 25, 23, 25, 21, 24, 25, 21, 24, 21, 23, 22, 23, 25, 23, 23, 22, 25, 25, 22, 22, 24, 25, 22, 24, 26, 26, 25, 23, 23, 25, 25, 23, 24, 24, 26, 25, 26, 25, 23, 25, 27, 26, 24, 23, 27, 25, 24, 24, 25, 27, 25, 27, 24, 27, 28, 26, 27, 26]
  },
  {
    id: "S-08",
    name: "Mdm Ong Bee Lian",
    unit: "#07-15",
    block: "Blk 406 Fajar Road",
    age: 82,
    urgency: "low",
    urgencyLabel: "Next review",
    confidence: 88,
    confidenceLimiter: null,
    trend30: 2,
    trendAll: 3,
    trendLabel30: "improving",
    trendLabelAll: "improving",
    weeksInTrend: 6,
    reason: "Her nights have settled since the meals started: down to 1 trip a night from 4 in November, with 6.3 hours of unbroken sleep.",
    evidence: [
      {
        source: "Sensor",
        weight: 1,
        detail: "Night trips are down from 4 a night in November to 1, and her sleep has lengthened to about 6.3 hours.",
        at: "29 Dec, 6:50 am"
      },
      {
        source: "Agent",
        weight: 0.9,
        detail: "She confirmed on 20 Dec that meals arrive daily and she is eating them.",
        at: "20 Dec, 11:30 am"
      },
      {
        source: "Partner",
        weight: 0.8,
        detail: "Meal partner has logged 38 deliveries in a row with no misses.",
        at: "28 Dec"
      },
      {
        source: "Visit",
        weight: 0.6,
        detail: "Volunteer who called on 14 Dec found her brighter and chatting about her grandson.",
        at: "14 Dec"
      }
    ],
    lastContact: "2 days ago",
    lastContactHours: 44,
    dataStale: false,
    agentCase: {
      pathway: "Meal delivery",
      stage: "Verified",
      stageIndex: 6,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "12 Nov",
      lastStep: "She confirmed on 20 Dec that meals arrive daily and she is eating them.",
      outcome: "succeeded"
    },
    agentRequest: null,
    agentHistory: [
      { at: "28 Dec, 5:00 pm", actor: "Partner", action: "Logged the 38th delivery in a row", outcome: "Delivered" },
      {
        at: "20 Dec, 11:30 am",
        actor: "Agent",
        action: "Asked whether the meals are arriving and being eaten",
        outcome: "She said yes — case verified"
      },
      {
        at: "14 Dec, 3:10 pm",
        actor: "Operator",
        action: "Logged a volunteer visit note",
        outcome: "She seemed brighter"
      },
      { at: "18 Nov, 12:05 pm", actor: "Partner", action: "Started daily meal delivery", outcome: "Delivered" },
      { at: "15 Nov, 9:30 am", actor: "Operator", action: "Referred her to the meal partner", outcome: "Accepted" },
      {
        at: "13 Nov, 10:40 am",
        actor: "Agent",
        action: "Offered meal delivery after she said she was skipping dinner",
        outcome: "She consented"
      },
      {
        at: "12 Nov, 7:15 am",
        actor: "Sensor",
        action: "Flagged four bathroom trips a night for a week",
        outcome: "Opened"
      }
    ],
    metrics: [
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 1.6,
        mad: 0.2,
        current: 1,
        series: [2.1, 1.6, 1.7, 1.8, 1.4, 1.5, 2.2, 2.1, 1.6, 1.6, 1.4, 1.5, 1.8, 2.1, 1.8, 1.7, 1.2, 1.3, 1, 1.2, 0.9, 1, 0.9, 1.5, 1.4, 1.2, 1, 1],
        worseDirection: "up"
      },
      {
        name: "Longest stretch asleep",
        unit: "hours",
        median: 4.7,
        mad: 0.2,
        current: 6.3,
        series: [4.8, 4.9, 4.6, 4.7, 4.6, 4.5, 5, 4.5, 4.5, 4.7, 4.5, 5.1, 4.8, 5.2, 4.7, 5.2, 5.1, 5.6, 5, 5.2, 6, 5.7, 6.2, 5.7, 5.7, 6.3, 6.3, 6.3],
        worseDirection: "down"
      }
    ],
    declineIndex: [68, 67, 69, 69, 67, 66, 66, 66, 64, 68, 66, 68, 64, 65, 63, 67, 64, 64, 63, 65, 66, 65, 62, 60, 60, 60, 60, 60, 60, 59, 55, 58, 55, 58, 52, 55, 54, 52, 51, 51, 53, 52, 48, 50, 46, 47, 45, 44, 44, 46, 45, 42, 41, 45, 43, 40, 41, 39, 38, 41, 39, 36, 35, 37, 34, 34, 37, 35, 36, 35, 33, 34, 32, 32, 29, 30, 30, 29, 28, 28, 29, 28, 28, 25, 23, 27, 24, 24, 24, 22]
  },
  {
    id: "S-09",
    name: "Mr Chandran Nair",
    unit: "#02-19",
    block: "Blk 601 Senja Road",
    age: 88,
    urgency: "low",
    urgencyLabel: "Next review",
    confidence: 79,
    confidenceLimiter: null,
    trend30: 0,
    trendAll: -1,
    trendLabel30: "stable",
    trendLabelAll: "slowly declining",
    weeksInTrend: 9,
    reason: "His own pattern has barely moved in nine weeks — a trip or so a night, same as always. He answers slowly, but he always answers.",
    evidence: [
      {
        source: "Sensor",
        weight: 0.9,
        detail: "Night trips and time in the bathroom have stayed close to his own usual figures all quarter.",
        at: "29 Dec, 7:00 am"
      },
      {
        source: "Agent",
        weight: 0.6,
        detail: "He answered the weekly hello on 23 Dec, four days after it was sent, as he usually does.",
        at: "23 Dec, 6:40 pm"
      }
    ],
    lastContact: "6 days ago",
    lastContactHours: 142,
    dataStale: false,
    agentCase: null,
    agentRequest: null,
    agentHistory: [
      {
        at: "23 Dec, 6:40 pm",
        actor: "Agent",
        action: "Received his reply to the weekly hello",
        outcome: "He said all is well"
      },
      { at: "19 Dec, 10:05 am", actor: "Agent", action: "Sent the weekly hello", outcome: "No reply for four days" },
      {
        at: "12 Dec, 10:05 am",
        actor: "Agent",
        action: "Sent the weekly hello",
        outcome: "He replied after three days"
      },
      {
        at: "05 Dec, 10:05 am",
        actor: "Agent",
        action: "Sent the weekly hello",
        outcome: "He replied after two days"
      },
      {
        at: "28 Nov, 4:00 pm",
        actor: "Operator",
        action: "Noted that he prefers Tamil voice notes to text",
        outcome: "Recorded"
      }
    ],
    metrics: [
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 1.4,
        mad: 0.3,
        current: 1.6,
        series: [1.5, 1, 1.8, 1.3, 1.2, 1.7, 1.4, 1.1, 1.3, 1.2, 1.8, 1.1, 1.4, 1, 1.4, 1.7, 1, 1.3, 1.7, 1.7, 1.4, 1, 1.5, 1.3, 1.5, 1.8, 1.2, 1.6],
        worseDirection: "up"
      },
      {
        name: "Time per bathroom visit",
        unit: "minutes",
        median: 6.2,
        mad: 0.3,
        current: 6.4,
        series: [5.9, 6.1, 6.4, 6.1, 5.5, 6.2, 6.5, 6.3, 6, 5.9, 6.4, 6.3, 6.4, 6.5, 6.3, 6.1, 5.8, 5.7, 5.6, 6.4, 5.8, 6.4, 6.5, 6.2, 6.3, 6.6, 6.6, 6.4],
        worseDirection: "up"
      }
    ],
    declineIndex: [24, 23, 23, 21, 22, 23, 23, 21, 23, 24, 23, 22, 22, 23, 23, 24, 26, 23, 23, 25, 26, 25, 25, 26, 24, 24, 26, 26, 26, 26, 26, 27, 24, 26, 25, 24, 25, 25, 25, 25, 26, 26, 26, 25, 28, 27, 27, 25, 29, 28, 27, 29, 27, 29, 27, 27, 30, 28, 30, 28, 29, 27, 28, 27, 31, 31, 31, 30, 31, 29, 32, 31, 31, 32, 29, 31, 32, 33, 30, 31, 30, 32, 32, 34, 34, 33, 31, 34, 32, 33]
  },
  {
    id: "S-10",
    name: "Mdm Yeo Guat Kheng",
    unit: "#10-44",
    block: "Blk 211 Pending Road",
    age: 74,
    urgency: "none",
    urgencyLabel: "No action",
    confidence: 94,
    confidenceLimiter: null,
    trend30: 0,
    trendAll: 1,
    trendLabel30: "stable",
    trendLabelAll: "slowly improving",
    weeksInTrend: 12,
    reason: "She sleeps about 7 hours straight and is up less than once a night, just as she has been all quarter. Nothing needs doing.",
    evidence: [
      {
        source: "Sensor",
        weight: 0.9,
        detail: "Sleeps about 7 hours straight and is up less than once a night, as she has been all quarter.",
        at: "29 Dec, 6:45 am"
      },
      {
        source: "Agent",
        weight: 0.8,
        detail: "She messaged the agent last night about her line dancing class.",
        at: "28 Dec, 9:50 pm"
      }
    ],
    lastContact: "9 hr ago",
    lastContactHours: 9,
    dataStale: false,
    agentCase: null,
    agentRequest: null,
    agentHistory: [
      {
        at: "28 Dec, 9:50 pm",
        actor: "Agent",
        action: "Chatted with her about her line dancing class",
        outcome: "She is going again on Friday"
      },
      {
        at: "24 Dec, 8:05 pm",
        actor: "Agent",
        action: "Wished her a good holiday weekend",
        outcome: "She replied the same evening"
      },
      {
        at: "18 Dec, 7:30 pm",
        actor: "Agent",
        action: "Asked how her week had been",
        outcome: "She said it was busy and good"
      },
      {
        at: "11 Dec, 7:30 pm",
        actor: "Agent",
        action: "Sent the weekly hello",
        outcome: "She replied the same evening"
      },
      { at: "01 Dec, 11:00 am", actor: "Operator", action: "Moved her to monthly review", outcome: "Recorded" }
    ],
    metrics: [
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 0.9,
        mad: 0.3,
        current: 0.7,
        series: [0.9, 1, 0.6, 1.2, 0.6, 1.2, 1, 0.7, 1, 1, 1.2, 0.6, 1.2, 0.6, 1.2, 0.4, 0.7, 0.7, 0.9, 1.2, 0.9, 0.4, 1, 0.9, 0.8, 0.4, 0.7, 0.7],
        worseDirection: "up"
      },
      {
        name: "Longest stretch asleep",
        unit: "hours",
        median: 6.8,
        mad: 0.3,
        current: 7,
        series: [6.4, 6.4, 6.6, 7.1, 7.1, 7, 6.9, 7, 6.4, 6.7, 6.9, 6.5, 7.1, 6.9, 7, 7.1, 6.5, 6.5, 6.5, 6.6, 6.5, 7.1, 6.5, 7.3, 7.1, 7.3, 7.1, 7],
        worseDirection: "down"
      }
    ],
    declineIndex: [19, 21, 21, 21, 19, 19, 20, 18, 20, 20, 18, 21, 18, 20, 21, 20, 18, 18, 18, 19, 19, 19, 19, 19, 18, 18, 17, 17, 19, 19, 16, 18, 19, 17, 17, 19, 18, 16, 16, 16, 15, 16, 18, 16, 15, 17, 17, 17, 16, 15, 17, 16, 16, 14, 16, 17, 16, 14, 16, 14, 14, 17, 16, 15, 15, 15, 14, 15, 13, 14, 14, 16, 15, 14, 15, 15, 15, 15, 14, 14, 15, 13, 12, 14, 14, 15, 12, 15, 15, 13]
  },
  {
    id: "S-11",
    name: "Mr Rajoo Muniandy",
    unit: "#06-121",
    block: "Blk 537 Jelapang Road",
    age: 80,
    urgency: "none",
    urgencyLabel: "No action",
    confidence: 91,
    confidenceLimiter: null,
    trend30: 0,
    trendAll: 1,
    trendLabel30: "stable",
    trendLabelAll: "slowly improving",
    weeksInTrend: 11,
    reason: "Steady all quarter — 1 trip a night, sleeping through, and his befriender visits every Tuesday without fail.",
    evidence: [
      {
        source: "Sensor",
        weight: 0.9,
        detail: "One bathroom trip a night and unbroken sleep, in line with his own figures since September.",
        at: "29 Dec, 6:35 am"
      },
      {
        source: "Visit",
        weight: 0.8,
        detail: "His befriender has visited every Tuesday since October and reports he is in good spirits.",
        at: "23 Dec"
      },
      {
        source: "Agent",
        weight: 0.6,
        detail: "He told the agent he has started going down to the void deck for chess.",
        at: "27 Dec, 5:30 pm"
      }
    ],
    lastContact: "1 day ago",
    lastContactHours: 26,
    dataStale: false,
    agentCase: {
      pathway: "Befriending",
      stage: "Verified",
      stageIndex: 6,
      stages: [
        "Identified",
        "Offered",
        "Consented",
        "Referred",
        "Acknowledged",
        "Delivered",
        "Verified"
      ],
      opened: "28 Sep",
      lastStep: "His befriender has visited weekly since October and he wants it to carry on.",
      outcome: "succeeded"
    },
    agentRequest: null,
    agentHistory: [
      {
        at: "27 Dec, 5:30 pm",
        actor: "Agent",
        action: "Asked how the Tuesday visits are going",
        outcome: "He said he looks forward to them"
      },
      {
        at: "23 Dec, 4:00 pm",
        actor: "Partner",
        action: "Befriender logged a weekly visit",
        outcome: "He was in good spirits"
      },
      {
        at: "20 Oct, 10:00 am",
        actor: "Agent",
        action: "Checked that the weekly visits had settled into a routine",
        outcome: "He said yes — case verified"
      },
      {
        at: "06 Oct, 2:15 pm",
        actor: "Partner",
        action: "Befriending team matched him with a volunteer",
        outcome: "First visit booked"
      },
      {
        at: "30 Sep, 9:20 am",
        actor: "Operator",
        action: "Referred him to the befriending team",
        outcome: "Accepted"
      },
      {
        at: "28 Sep, 8:50 am",
        actor: "Agent",
        action: "Offered a befriender after he said his days were long",
        outcome: "He consented"
      }
    ],
    metrics: [
      {
        name: "Night bathroom visits",
        unit: "per night",
        median: 1.1,
        mad: 0.2,
        current: 1,
        series: [1.2, 0.8, 1.4, 1.1, 0.9, 1.1, 0.9, 1.1, 0.8, 0.8, 1.4, 1.3, 1.5, 0.7, 1.5, 1.1, 1.3, 1.1, 1.2, 1.3, 1, 0.9, 1.2, 0.9, 1, 1.4, 1.3, 1],
        worseDirection: "up"
      }
    ],
    declineIndex: [28, 27, 24, 26, 27, 26, 25, 25, 24, 25, 26, 24, 25, 26, 23, 24, 25, 23, 25, 25, 24, 22, 24, 22, 23, 22, 24, 23, 23, 24, 22, 22, 23, 22, 22, 22, 21, 20, 22, 22, 20, 22, 22, 22, 22, 20, 22, 20, 23, 20, 20, 22, 22, 22, 21, 21, 19, 21, 21, 19, 19, 20, 21, 21, 20, 19, 21, 18, 21, 20, 21, 18, 18, 18, 18, 19, 19, 18, 18, 19, 17, 18, 17, 18, 17, 18, 16, 19, 18, 18]
  }
];

export const DEVICES = [
  {
    seniorId: "S-02",
    seniorName: "Mr Lim Kah Meng",
    unit: "#04-233",
    node: "Bed node",
    nodeType: "Piezo BCG + STM32WLE5",
    severity: "critical",
    issue: "Silent since 25 Dec — no heartbeat for 4 days",
    diagnosis: "Battery flat, or the sensing mat has slipped out from under the mattress",
    lastSeen: "25 Dec, 11:48 pm",
    batteryPct: 6,
    rssi: -119,
    action: "Bring a spare node and two AA lithium cells on the door knock today"
  },
  {
    seniorId: "S-05",
    seniorName: "Mdm Tan Siew Hoon",
    unit: "#09-88",
    node: "Bathroom node",
    nodeType: "PIR + AHT20 + reed",
    severity: "degraded",
    issue: "Motion reading has not changed at all for 3 days — no variance",
    diagnosis: "Dust or a cobweb on the motion lens; the node is healthy but blind",
    lastSeen: "4 min ago",
    batteryPct: 71,
    rssi: -88,
    action: "Wipe the lens with a dry cloth during this week’s visit, then watch for 24 hours"
  },
  {
    seniorId: "S-03",
    seniorName: "Mdm Kamala Devi Subramaniam",
    unit: "#11-07",
    node: "Bathroom node",
    nodeType: "PIR + AHT20 + reed",
    severity: "degraded",
    issue: "Door sensor says the door never opens, but motion logs about 6 entries a day",
    diagnosis: "The magnet on the door frame has shifted or dropped off",
    lastSeen: "2 min ago",
    batteryPct: 64,
    rssi: -97,
    action: "Re-stick the magnet level with the reed and check the gap is under 15 mm"
  },
  {
    seniorId: "S-07",
    seniorName: "Mdm Noorain binte Hassan",
    unit: "#12-220",
    node: "Bed node",
    nodeType: "Piezo BCG + STM32WLE5",
    severity: "minor",
    issue: "Battery at 14% — roughly 9 days left",
    diagnosis: "Cells are near end of life; they went in on 14 Mar 2026",
    lastSeen: "6 min ago",
    batteryPct: 14,
    rssi: -83,
    action: "Swap both cells at the next routine visit — no need for a special trip"
  },
  {
    seniorId: "S-06",
    seniorName: "Mr Joseph Pereira",
    unit: "#05-301",
    node: "Bathroom node",
    nodeType: "PIR + AHT20 + reed",
    severity: "minor",
    issue: "Reported 44.8°C in the bathroom at 3 am — not a believable reading",
    diagnosis: "The node is sitting against the water heater pipe, or the sensor connector is loose",
    lastSeen: "1 min ago",
    batteryPct: 58,
    rssi: -91,
    action: "Move the node 30 cm clear of the pipe and reseat the connector"
  }
];

export const BLOCKS = [
  {
    name: "Blk 164 Petir Road",
    seniorsEnrolled: 24,
    byUrgency: { critical: 1, high: 1, medium: 3, low: 6, none: 13 },
    gatewayId: "GW-BP-164",
    note: "Lift B is out until 2 Jan, so upper-floor visits mean the stairs."
  },
  {
    name: "Blk 211 Pending Road",
    seniorsEnrolled: 31,
    byUrgency: { critical: 0, high: 2, medium: 4, low: 7, none: 18 },
    gatewayId: "GW-BP-211",
    note: "Largest caseload in the cluster; north-face flats have the weakest radio signal."
  },
  {
    name: "Blk 406 Fajar Road",
    seniorsEnrolled: 27,
    byUrgency: { critical: 0, high: 1, medium: 5, low: 8, none: 13 },
    gatewayId: "GW-BP-406",
    note: "Gateway drops out in heavy rain — gaps here are usually the radio, not the flat."
  },
  {
    name: "Blk 537 Jelapang Road",
    seniorsEnrolled: 22,
    byUrgency: { critical: 0, high: 1, medium: 3, low: 5, none: 13 },
    gatewayId: "GW-BP-537",
    note: "Three new sign-ups this month, so several baselines are still building."
  },
  {
    name: "Blk 601 Senja Road",
    seniorsEnrolled: 26,
    byUrgency: { critical: 0, high: 0, medium: 4, low: 6, none: 16 },
    gatewayId: "GW-BP-601",
    note: "Quietest block this fortnight; the RC holds a Thursday morning coffee session here."
  },
  {
    name: "Blk 268 Bangkit Road",
    seniorsEnrolled: 17,
    byUrgency: { critical: 0, high: 1, medium: 2, low: 4, none: 10 },
    gatewayId: "GW-BP-268",
    note: "Smallest block; rooftop power has tripped twice this month, so uptime looks poor."
  }
];

export const GATEWAYS = [
  {
    id: "GW-BP-164",
    block: "Blk 164 Petir Road",
    status: "online",
    statusLabel: "All nodes reporting",
    uptimePct30d: 99.8,
    nodesOnline: 48,
    nodesTotal: 48,
    lastSeen: "2 min ago",
    rssiAvg: -82,
    model: "RAK7268",
    note: "Healthy. One bed node is on a low battery but still reporting."
  },
  {
    id: "GW-BP-211",
    block: "Blk 211 Pending Road",
    status: "degraded",
    statusLabel: "Two nodes unreachable",
    uptimePct30d: 96.4,
    nodesOnline: 60,
    nodesTotal: 62,
    lastSeen: "3 min ago",
    rssiAvg: -104,
    model: "RAK7268",
    note: "North-face flats sit at the edge of range; Mr Lim’s bed node is one of the two missing."
  },
  {
    id: "GW-BP-406",
    block: "Blk 406 Fajar Road",
    status: "degraded",
    statusLabel: "Drops out in rain",
    uptimePct30d: 93.4,
    nodesOnline: 50,
    nodesTotal: 54,
    lastSeen: "1 min ago",
    rssiAvg: -99,
    model: "RAK7268",
    note: "Water has got into the antenna cable. A replacement lead is on order for 5 Jan."
  },
  {
    id: "GW-BP-537",
    block: "Blk 537 Jelapang Road",
    status: "online",
    statusLabel: "All nodes reporting",
    uptimePct30d: 99.3,
    nodesOnline: 44,
    nodesTotal: 44,
    lastSeen: "2 min ago",
    rssiAvg: -79,
    model: "RAK7268",
    note: "Best signal in the cluster since the gateway moved to the lift motor room."
  },
  {
    id: "GW-BP-601",
    block: "Blk 601 Senja Road",
    status: "online",
    statusLabel: "All nodes reporting",
    uptimePct30d: 98.6,
    nodesOnline: 51,
    nodesTotal: 52,
    lastSeen: "1 min ago",
    rssiAvg: -85,
    model: "RAK7289",
    note: "One bathroom node reports fine but its motion reading is stuck — see the device list."
  },
  {
    id: "GW-BP-268",
    block: "Blk 268 Bangkit Road",
    status: "online",
    statusLabel: "Back up since 18 Dec",
    uptimePct30d: 88.1,
    nodesOnline: 34,
    nodesTotal: 34,
    lastSeen: "4 min ago",
    rssiAvg: -88,
    model: "RAK7268",
    note: "Rooftop power tripped twice in December, which is why the month looks bad. Stable since the 18th."
  }
];
