/* English lesson bodies, by lesson id. Spanish (src/data/lessons.js) is the source of truth;
   same blocks, same order, same shape. Titles and checks live in titles.en.js / checks.en.js. */
export const LESSON_BODIES_EN_3 = {
  reg1: [
    {
      t: "p",
      x: "LoRaWAN operates in unlicensed bands, and those bands are regulated differently in each part of the world: different frequencies, different power limits and, above all, different philosophies for controlling channel occupancy. The protocol specification (TS001) is single and universal; everything that depends on geography lives in a separate document, the Regional Parameters (RP002).",
    },
    {
      t: "key",
      x: "TS001 defines what frames and commands look like. RP002 defines on which frequencies, with which data rates, at what power and under which restrictions transmissions are made. Knowing what is in each document is itself exam material.",
    },
    { t: "h", x: "Anatomy of a regional plan" },
    { t: "p", x: "Every regional plan specifies the same set of elements:" },
    {
      t: "list",
      x: [
        "The default channels that every device must implement out of the box, which allow joining without prior configuration.",
        "The mapping between data rate and radio parameters: which SF and bandwidth are DR0, DR1, and so on.",
        "The maximum payload size allowed at each data rate.",
        "The transmit power levels and their maximum value.",
        "The default RX1 and RX2 parameters and the receive delays.",
        "The occupancy restrictions: duty cycle, dwell time, or both.",
      ],
    },
    { t: "h", x: "Two control philosophies" },
    {
      t: "table",
      head: ["", "Duty cycle", "US915 FCC FHSS example"],
      rows: [
        ["Where", "Europe and regions that follow ETSI", "US915, 20 dB bandwidth < 250 kHz"],
        ["What it limits", "The percentage of time a sub-band is occupied", "Total occupancy per frequency"],
        ["Typical value", "1% per hour in the default bands", "400 ms per frequency in 20 s"],
        ["Practical effect", "Few messages per hour, especially at high SFs", "Hopping across at least 50 channels"],
      ],
    },
    {
      t: "p",
      x: "In US915, FHSS with a 20 dB bandwidth below 250 kHz requires at least 50 channels and allows up to 400 ms total per frequency in 20 s. Hybrid systems and DTS have separate rules.",
    },
    {
      t: "warn",
      x: "Occupancy adds up transmissions on a frequency during the applicable interval. Several short frames can exhaust the allowance.",
    },
    { t: "h", x: "How a device learns additional channels" },
    {
      t: "p",
      x: "Initial channels depend on region and provisioning, including ABP. In OTAA, CFList can supply frequencies or masks. NewChannelReq changes channels in supported dynamic plans and LinkADRReq manages masks in fixed plans too.",
    },
  ],
  reg2: [
    {
      t: "p",
      x: "This is the plan that is asked about most and the one you will probably use. It is worth memorizing in full.",
    },
    { t: "h", x: "Channels" },
    {
      t: "p",
      x: "Three mandatory channels that every device must implement: 868.1, 868.3 and 868.5 MHz, all with 125 kHz bandwidth and supporting DR0 to DR5. They are the ones used for joining, which is why no device can do without them.",
    },
    {
      t: "p",
      x: "Most networks add five more channels, typically 867.1, 867.3, 867.5, 867.7 and 867.9 MHz, communicated via CFList or NewChannelReq, up to the usual eight of a standard gateway.",
    },
    { t: "h", x: "Classic EU868 plan (DR0–DR7) without FOpts or repeater compatibility requirements" },
    {
      t: "table",
      head: ["DR", "Configuration", "Bit rate", "Application payload"],
      rows: [
        ["DR0", "SF12 / 125 kHz", "250 bit/s", "51 B"],
        ["DR1", "SF11 / 125 kHz", "440 bit/s", "51 B"],
        ["DR2", "SF10 / 125 kHz", "980 bit/s", "51 B"],
        ["DR3", "SF9 / 125 kHz", "1,760 bit/s", "115 B"],
        ["DR4", "SF8 / 125 kHz", "3,125 bit/s", "242 B"],
        ["DR5", "SF7 / 125 kHz", "5,470 bit/s", "242 B"],
        ["DR6", "SF7 / 250 kHz", "11,000 bit/s", "242 B"],
        ["DR7", "GFSK 50 kbps", "50,000 bit/s", "242 B"],
      ],
    },
    {
      t: "key",
      x: "In EU868, DR + SF = 12 from DR0 to DR5. DR0 is SF12 and DR5 is SF7. DR6 uses 250 kHz and DR7 uses FSK. LR-FHSS has its own payload limits.",
    },
    { t: "h", x: "Receive windows" },
    {
      t: "p",
      x: "By default RX1 reuses the uplink frequency and, with RX1DROffset=0, keeps the same DR for DR0–DR7. For LR-FHSS check the regional table. DlChannelReq can change frequency. RX2 defaults to 869.525 MHz and DR0 in the 10% sub-band.",
    },
    { t: "h", x: "Power and occupancy" },
    {
      t: "table",
      head: ["Sub-band", "Power", "Duty cycle"],
      rows: [
        ["868.0 – 868.6 MHz", "25 mW (14 dBm ERP)", "1%"],
        ["868.7 – 869.2 MHz", "25 mW", "0.1%"],
        ["869.4 – 869.65 MHz", "500 mW", "10%"],
      ],
    },
    {
      t: "warn",
      x: "Add 2.15 dB to convert ERP to EIRP. Thus 14 dBm ERP equals 16.15 dBm EIRP, about 16 dBm rounded.",
    },
    { t: "h", x: "Practical consequence of the 1% limit" },
    {
      t: "p",
      x: "With 12 application bytes at SF12 (1,483 ms), 1% allows about 24 messages per hour. Uniform spacing gives about 147 s idle time. SF7 (62 ms) allows over 500 messages per hour.",
    },
  ],
  reg3: [
    { t: "h", x: "US915 classic plan" },
    {
      t: "p",
      x: "The North American plan is structurally different from the European one. In the uplink it defines 64 channels of 125 kHz starting at 902.3 MHz with 200 kHz spacing, which support DR0 to DR3, plus 8 channels of 500 kHz starting at 903.0 MHz with 1.6 MHz spacing, which support DR4. In the downlink there are 8 channels of 500 kHz starting at 923.3 MHz, with 600 kHz spacing.",
    },
    {
      t: "table",
      head: ["Aspect", "Classic EU868", "Classic US915"],
      rows: [
        ["Uplink channels", "3 mandatory + additional", "64 x 125 kHz + 8 x 500 kHz"],
        ["Downlink channels", "Same as the uplink + RX2", "8 dedicated 500 kHz"],
        ["Restriction", "1% on default channels", "Depends on FCC mode and bandwidth"],
        ["RX2", "869.525 MHz, DR0", "923.3 MHz, DR8 (SF12/500 kHz)"],
        ["Slowest uplink SF at 125 kHz", "SF12", "SF10"],
      ],
    },
    {
      t: "p",
      x: "A typical sub-band groups eight 125 kHz channels and one 500 kHz channel. A gateway covering only that group misses join attempts on other channels.",
    },
    {
      t: "warn",
      x: "During acquisition follow the regional channel and DR sequence. Check compliance requirements before restricting join to one sub-band.",
    },
    { t: "h", x: "AS923" },
    {
      t: "p",
      x: "AS923 is not a single plan but a base plan with frequency offsets that produce several regional groups, AS923-1 to AS923-4, depending on the country. The protocol and the data rates are common; what changes is the frequency offset. Some countries also apply dwell time and others local duty-cycle restrictions, which makes it the most heterogeneous plan.",
    },
    { t: "h", x: "Other regions worth recognizing" },
    {
      t: "table",
      head: ["Plan", "Region", "Distinguishing feature"],
      rows: [
        ["AU915", "Australia", "Structure similar to US915 with its own channels"],
        ["IN865", "India", "Three default channels in 865–867 MHz and up to 30 dBm EIRP"],
        ["KR920", "Korea", "Requires listen before talk (LBT)"],
        ["CN470", "China", "96 channels, with specific downlink plans"],
        ["RU864", "Russia", "Similar to EU868 with a shifted band"],
      ],
    },
    {
      t: "key",
      x: "What to take to the exam is not every plan by heart, but the axes that set them apart: number and width of channels, restriction mechanism (duty cycle, dwell time or LBT), RX2 parameters, and whether the downlink uses dedicated channels or the uplink ones.",
    },
    {
      t: "p",
      x: "A final note: LR-FHSS appears as additional data rates in several regional plans, in the uplink only. It is intended for very high device densities and for direct reception by low-Earth-orbit satellites, a fast-growing use case.",
    },
  ],
  ops1: [
    {
      t: "p",
      x: "The link budget is the decibel accounting between the transmitter and the receiver. It determines whether a communication is possible before anything is installed.",
    },
    {
      t: "formula",
      x: "margin = P_tx + G_tx − L_tx − L_path + G_rx − L_rx − sensitivity",
      note: "Everything in dB or dBm. If the margin is positive, the link closes on paper.",
    },
    { t: "h", x: "The terms, one by one" },
    {
      t: "list",
      x: [
        "P_tx is conducted power at the transmitter output. For EIRP add G_tx in dBi and subtract L_tx. ERP is 2.15 dB lower.",
        "G_tx and G_rx: antenna gains. A higher-gain antenna concentrates energy in one plane, it does not create it: it gains horizontal range at the expense of vertical coverage.",
        "L_tx and L_rx: cable and connector losses. With cheap cable at 868 MHz, 3 dB is easily lost in a few meters.",
        "L_path: the real unknown. In free space at 868 MHz, one kilometer costs about 91 dB, but in an urban environment it can cost much more.",
        "Sensitivity: depends on the chosen SF, from −123 dBm at SF7 to −137 dBm at SF12.",
      ],
    },
    {
      t: "key",
      x: "The link budget is where the spreading factor proves its worth: the 14 dB separating SF7 from SF12 add directly to the margin. It is the most powerful lever you have, and also the most expensive in airtime.",
    },
    { t: "h", x: "Propagation models" },
    {
      t: "p",
      x: "The log-distance model expresses the loss as a reference at one kilometer plus a logarithmic growth with exponent n:",
    },
    {
      t: "formula",
      x: "L(d) = L(1 km) + 10·n·log₁₀(d)",
      note: "At 868 MHz, L(1 km) ≈ 91 dB in free space. n ≈ 2 in line of sight, 2.7 in suburban, 3.2 in urban and above 3.5 in dense urban or indoor environments.",
    },
    {
      t: "p",
      x: "The resulting distance is a limit of the path loss model. It does not guarantee line of sight or account on its own for the horizon, antenna heights or Earth curvature.",
    },
    { t: "h", x: "Height and the Fresnel zone" },
    {
      t: "p",
      x: "On long links, what dominates is not power but geometry. The first Fresnel zone is the ellipsoid around the straight line between antennas through which most of the energy travels. If an obstacle intrudes into it, there are diffraction losses even when there is apparent line of sight.",
    },
    {
      t: "warn",
      x: "Raising the gateway antenna usually pays off more than increasing its gain. Height clears the Fresnel zone and widens the radio horizon; gain only redistributes energy and can leave nearby nodes, right below the antenna, without coverage.",
    },
    { t: "h", x: "Fade margin" },
    {
      t: "p",
      x: "A 10–20 dB margin is a guideline. Adjust it for target availability and changes in vegetation, traffic or node position. Validate with field measurements.",
    },
  ],
  ops2: [
    {
      t: "p",
      x: "In classic random LoRaWAN access, the node transmits without first sensing the channel. Depending on the plan and access method, channel sensing such as LBT may also apply.",
    },
    { t: "h", x: "The ALOHA model" },
    {
      t: "p",
      x: "In ideal pure ALOHA with equal frame durations and Poisson arrivals, Pcol = 1 − exp(−2G). G is offered load in frames per frame time. In real radio, capture, relative powers, partial overlap and receiver capabilities may allow a frame to survive.",
    },
    { t: "h", x: "The disproportionate cost of high SFs" },
    {
      t: "p",
      x: "From SF7 to SF12, Tsym increases 32-fold. With 12 application bytes on uplink and no FOpts (125 kHz, CR 4/5), airtime rises from 62 to 1,483 ms, about 24-fold.",
    },
    {
      t: "key",
      x: "This is the far-node effect: a small percentage of devices operating at SF11 and SF12 can consume most of the cell's capacity. That is why ADR is not a battery optimization, it is a network capacity measure.",
    },
    { t: "h", x: "Levers for scaling" },
    {
      t: "list",
      x: [
        "Well-tuned ADR: moves each node to the fastest data rate its link tolerates.",
        "More channels: they multiply the dimensions across which traffic is spread.",
        "More gateways: they do not just extend coverage, they bring nodes closer and lower their average spreading factor.",
        "Fewer confirmed frames: each acknowledgement consumes gateway transmission, and the downlink is the scarce resource.",
        "Compact payloads: fewer bytes mean fewer milliseconds of occupancy.",
        "NbTrans at 1 unless necessary: each repetition multiplies occupancy by the same factor.",
      ],
    },
    {
      t: "warn",
      x: "Adding a gateway to a saturated cell does not always solve the uplink problem, because the air is still the same. What it does do is shorten distances and let ADR lower the spreading factors, which is where the real gain lies.",
    },
    { t: "h", x: "Symptoms of saturation" },
    {
      t: "p",
      x: "A cell at its limit can be recognized by specific signs: an increase in confirmed frames without ACK, gateways dropping downlinks because their duty cycle is exhausted, a rise in the average spreading factor, and a delivery rate that falls during the busiest hours. If the nodes also start retransmitting, the congestion feeds on itself.",
    },
    {
      t: "p",
      x: "The right diagnosis is almost never \"we need more gateways\". It is usually \"there are too many nodes at a high SF\" or \"confirmations are being used where they were not needed\".",
    },
  ],
  ops3: [
    { t: "h", x: "Energy budget" },
    {
      t: "p",
      x: "Add sleep, sensing and radio consumption. Which component dominates depends on current and time spent in each state.",
    },
    {
      t: "p",
      x: "With 12 application bytes, 125 kHz, CR 4/5 and equal current, SF12 transmission uses about 24 times the charge of SF7 without FOpts. The full cycle includes reception and sleep. Class A opens windows after unconfirmed uplinks too. Confirmed traffic adds ACKs, actual reception and possible retries.",
    },
    {
      t: "list",
      x: [
        "If transmission dominates, reduce airtime.",
        "Avoid confirmations in periodic telemetry; a lost reading rarely justifies the cost.",
        "Joining on the first attempt takes one node transmission and one network reply. Retries increase consumption.",
        "Compress the payload, but remember there are 13 bytes of fixed overhead that you cannot eliminate.",
      ],
    },
    { t: "h", x: "FUOTA" },
    {
      t: "p",
      x: "A multicast FUOTA campaign typically coordinates these four functions. Timing and firmware management may also use other mechanisms.",
    },
    {
      t: "num",
      x: [
        "Clock synchronization, so that all devices in the group share a time reference.",
        "Remote multicast setup, which creates a group with its own key and multicast session.",
        "Fragmented data block transport, which splits the binary into pieces and adds redundancy so that a device can reconstruct the file even if it loses fragments.",
        "Firmware management, which queries versions and commands the application of the image.",
      ],
    },
    {
      t: "p",
      x: "During distribution, nodes can temporarily switch to B or C. Without redundancy, a lost fragment leaves the block incomplete and recovery depends on available retransmission mechanisms.",
    },
    {
      t: "warn",
      x: "FUOTA is expensive in airtime and in battery. Updating a large fleet consumes a notable fraction of network capacity for hours, and it must be planned outside peak hours and with duty-cycle headroom.",
    },
    { t: "h", x: "Geolocation" },
    {
      t: "p",
      x: "TDoA compares arrival times at three or more gateways with precise synchronized timestamps, for example using GNSS. Accuracy depends on geometry. RSSI typically gives a coarser estimate.",
    },
    { t: "h", x: "Certification" },
    {
      t: "p",
      x: "The LoRaWAN Certified program verifies, on authorized test benches, that a device complies with the specification and the regional parameters: that it respects the receive windows, processes MAC commands correctly, handles counters properly and behaves as it should in its region.",
    },
    {
      t: "key",
      x: "LoRaWAN certification is different from regulatory certification. A device needs CE marking under the RED directive in Europe or FCC certification in the United States in order to be sold; LoRaWAN Certified attests to interoperability, not to the legality of its emissions.",
    },
  ],
  ops4: [
    { t: "p", x: "There are places the gateway signal does not reach: basements, meter pits, deep indoor locations. Adding another gateway requires power and an Internet connection. The relay, defined in TS011, is a cheaper alternative: a device that listens to the end-device and forwards its frames." },
    { t: "key", x: "A relay is a LoRaWAN end-device, not a gateway. It uses the same kind of hardware as any end-device, often runs on batteries and has its own session with the network." },
    { t: "h", x: "Waking the relay up: the WOR frame" },
    { t: "p", x: "A battery-powered relay cannot listen all the time. It scans the channel at intervals using channel activity detection (CAD), every 1,000 ms by default, and goes back to sleep. That is why the end-device first sends a Wake On Radio (WOR) frame with a preamble of up to 1 second, so that one of those scans can detect it." },
    { t: "h", x: "The complete exchange" },
    { t: "num", x: [
      "The end-device sends the WOR. It announces the frequency and data rate of the frame that follows.",
      "The relay checks the WOR and may answer with a WOR ACK, which reports its state and allows synchronization.",
      "The end-device sends its normal LoRaWAN uplink. If a gateway hears it directly, that works too.",
      "The relay places that complete uplink inside one of its own, with the radio metadata, and sends it to the network.",
      "If there is an answer, the Network Server sends it to the relay in the relay's own RX1 or RX2 windows.",
      "The relay retransmits it to the end-device in a new window, RXR.",
    ] },
    { t: "warn", x: "The relay never acknowledges a Join-Request WOR: before the join there are no keys to authenticate it with. It only acknowledges WOR frames for Class A uplinks." },
    { t: "h", x: "Values worth recognizing" },
    { t: "table", head: ["Parameter", "Value", "Document"], rows: [
      ["Forwarded traffic port (LA_FPORT_RELAY)", "226", "TS011"],
      ["RXR_DELAY, from the end of the uplink", "18 s", "RP002"],
      ["WOR_ACK_DELAY, WOR_DATA_DELAY and RELAY_FWD_DELAY", "50 ms each", "RP002"],
      ["Trusted end-devices it must support, at minimum", "16", "RP002"],
      ["WOR attempts without ACK after which sending the uplink is recommended", "8", "RP002"],
      ["Default WOR channel 0 in EU868", "865.1 MHz, SF9, 125 kHz", "RP002"],
    ] },
    { t: "p", x: "The WOR protocol uses LoRa modulation only. An uplink meant to go through a relay cannot use LR-FHSS either." },
    { t: "h", x: "Synchronizing to save energy" },
    { t: "list", x: [
      "Initialized: the end-device knows nothing about the relay and uses the maximum preamble.",
      "Synchronized: after a WOR ACK it knows the scan schedule and can shorten the preamble.",
      "Unsynchronized: clock drift exceeds the scan period, or 8 consecutive uplink WOR frames have gone without an ACK. It returns to the maximum preamble. Another 8 without an ACK return it to initialized and it discards the relay configuration.",
    ] },
    { t: "h", x: "Security" },
    { t: "p", x: "The link between end-device and relay has its own keys. WorSIntKey, for integrity, and WorSEncKey, for encryption, come from RootWorSKey. RootWorSKey is derived from NwkSKey in 1.0.x and from NwkSEncKey in 1.1, and the network delivers it to the relay. In ABP it is provisioned in the end-device." },
    { t: "key", x: "The relay holds neither the AppSKey, the root keys nor the end-device's LoRaWAN session keys. It can see the headers of the original frame, but it cannot decrypt the data or change it without the MIC revealing it." },
    { t: "h", x: "How the network controls it" },
    { t: "table", head: ["Command", "Direction", "Purpose"], rows: [
      ["RelayConfReq", "Server to relay", "Enables the relay and configures its channels and scan rate."],
      ["EndDeviceConfReq", "Server to end-device", "Configures the end-device's relay mode."],
      ["FilterListReq", "Server to relay", "Decides which Join-Requests are forwarded, by JoinEUI and DevEUI prefix."],
      ["UpdateUplinkListReq", "Server to relay", "Adds a trusted end-device and delivers its RootWorSKey."],
      ["CtrlUplinkListReq", "Server to relay", "Removes a trusted end-device or reads its WOR counter."],
      ["ConfigureFwdLimitReq", "Server to relay", "Adjusts the forwarding limits."],
      ["NotifyNewEndDeviceReq", "Relay to server", "Reports an unknown end-device."],
    ] },
    { t: "p", x: "To avoid draining its battery and airtime, the relay applies a token bucket to each message type. Each forwarded uplink spends tokens, which are replenished every hour. The network can remove the limit for a message type. The duty cycle still takes precedence over those limits." },
    { t: "warn", x: "Forwarding takes up space. The end-device's frame travels inside another one, so its payload must fit the relay's data rate and the \"repeater compatible\" tables in RP002." },
  ],
};
