/* Banco de tests en inglés, indexado por el `id` de src/data/questions.js.

   Solo texto: enunciado, opciones y explicación. El índice de la respuesta
   correcta (`a`), el dominio y la referencia a la especificación viven en el
   original español y no se repiten aquí. Las opciones van en el MISMO orden
   que en español, por eso `a` sigue valiendo; shuffleOptions() baraja después.

   Terminología: la de las especificaciones de la LoRa Alliance en inglés
   (TS001, RP002, TS002). El test translations.test.js exige que cada id del
   banco tenga aquí su traducción con cuatro opciones. */
export const QUESTIONS_EN = {
  1: { q: "Which modulation technique does LoRa use at the physical layer?", opts: ["Narrowband FSK", "64-carrier OFDM", "DSSS with Gold codes", "Chirp Spread Spectrum (CSS)"], exp: "LoRa uses Chirp Spread Spectrum: the carrier sweeps linearly across a frequency range (chirp). It gives high immunity to noise and to the Doppler effect, and allows demodulation below the noise floor. LoRaWAN also supports GFSK on some data rates (DR7 in EU868)." },
  2: { q: "If the spreading factor goes from SF7 to SF8 while keeping the bandwidth, what happens to the symbol duration?", opts: ["It is halved", "It does not change", "It doubles", "It is multiplied by four"], exp: "At fixed BW, Tsym = 2^SF / BW doubles. The bit rate falls by a factor that depends on SF, CR and LDRO." },
  3: { q: "What is the symbol duration with SF12 and BW = 125 kHz?", opts: ["8.192 ms", "4.096 ms", "1.024 ms", "32.768 ms"], exp: "Tsym = 2^12 / 125000 = 4096 / 125000 = 32.768 ms. It is the longest symbol in classic LoRaWAN and the reason SF12 has times on air of several seconds." },
  4: { q: "Why is Low Data Rate Optimization (LDRO) enabled at SF11 and SF12 with BW 125 kHz?", opts: ["To increase the transmit power", "To compensate for clock drift during very long symbols", "To reduce PA power consumption", "To allow the use of CR 4/8"], exp: "With symbols lasting tens of milliseconds, oscillator drift can misalign demodulation. LDRO removes 2 bits per symbol (DE=1 in the ToA formula) to provide margin, at the cost of a lower effective rate." },
  5: { q: "Two nodes transmit at the same time on the same frequency with SF7 and SF10. What is most likely?", opts: ["They collide and both packets are lost", "The gateway switches to the higher SF and discards the rest", "Only the SF7 one is always received", "The gateway can demodulate both thanks to the quasi-orthogonality of the SFs"], exp: "Spreading factors are quasi-orthogonal: a multichannel gateway with parallel demodulators can simultaneously receive signals with different SFs on the same channel, as long as the difference in received power does not exceed the co-channel rejection margin." },
  6: { q: "What does Coding Rate 4/5 represent in LoRa?", opts: ["One redundancy bit for every 4 useful bits", "Four out of every five packets carry a CRC", "The ratio between BW and SF", "The permitted duty cycle ratio"], exp: "The CR indicates the Hamming-type forward error correction (FEC): 4/5 adds 1 parity bit for every 4 data bits; 4/8 adds 4. More redundancy improves robustness but lengthens the time on air." },
  7: { q: "Approximate order of receiver sensitivity for SF12/BW125 in a typical transceiver:", opts: ["−98 dBm", "−110 dBm", "−123 dBm", "−137 dBm"], exp: "SF7/125 kHz is around −123 dBm and SF12/125 kHz reaches about −137 dBm (the SX1276 datasheet gives −136 dBm at 868 and 915 MHz). That extra margin of ~14 dB is the processing gain that gives LoRa its kilometre-scale range." },
  8: { q: "In the LoRaWAN data airtime formula (LoRa SF7–SF12), how long is the preamble including synchronization?", opts: ["Exactly 8 symbols", "16 symbols", "12.25 symbols (8 + 4.25)", "6 symbols"], exp: "The 8 programmed symbols are followed by 2 sync symbols and a 2.25-symbol start delimiter. Beacons use a different configuration." },
  9: { q: "What effect does doubling the bandwidth from 125 to 250 kHz have while keeping the SF?", opts: ["It doubles the range", "It doubles the bit rate and reduces sensitivity by ~3 dB", "It does not affect sensitivity", "It halves power consumption"], exp: "When BW is doubled, Tsym is halved: twice the rate and half the time on air, but twice the noise power enters, which degrades sensitivity by about 3 dB." },
  10: { q: "LR-FHSS is introduced in LoRaWAN mainly to:", opts: ["Improve capacity in very dense networks and direct-to-satellite links", "Increase the maximum payload", "Replace GFSK on downlink", "Enable Class B without a beacon"], exp: "LR-FHSS (Long Range Frequency Hopping Spread Spectrum) is used on uplink, appears at high data rates in the Regional Parameters and improves robustness and capacity in dense deployments, in addition to enabling reception by LEO satellites." },
  11: { q: "At fixed power, BW and payload, how does raising SF affect transmit energy?", opts: ["It reduces it, because it transmits with less power", "It increases it, because the transmitter is active much longer", "It has no influence", "It depends only on the coding rate"], exp: "At fixed power, energy scales with airtime. From SF7 to SF12, Tsym increases 32-fold and airtime about 24-fold (62 to 1,483 ms for 12 application bytes on uplink without FOpts, 125 kHz and CR 4/5)." },
  12: { q: "The Sync Word field in LoRa is used to:", opts: ["Filter frames by the configured sync word", "Encrypt the physical header", "Synchronize the beacon clock", "Indicate the coding rate"], exp: "The Sync Word is sent in clear text to filter mismatched frames. RP002-1.0.5 uses 0x34 for SF7–SF12 and 0x12 for SF5–SF6, including on private networks." },
  13: { q: "The topology of a LoRaWAN network is described as:", opts: ["Star of stars", "Mesh with routing between nodes", "Redundant ring", "Hierarchical tree with repeaters"], exp: "Nodes send to gateways, which forward to the NS. In the basic architecture nodes do not forward other traffic. Relay is an extension." },
  14: { q: "What role does the gateway play in LoRaWAN?", opts: ["It decrypts the application payload before forwarding it", "It decides which devices may join the network", "It acts as a transparent bridge that forwards frames with radio metadata", "It generates the session keys"], exp: "The gateway is a stateless bridge: it decrypts nothing and is not associated with specific devices. It adds metadata (RSSI, SNR, timestamp, channel) and delivers the frame to the Network Server, which decides and deduplicates." },
  15: { q: "Who removes the duplicates when several gateways receive the same uplink?", opts: ["The Join Server", "The gateway itself, using CAD", "The Application Server", "The Network Server"], exp: "The NS removes duplicates and can select a downlink gateway based on signal quality and availability." },
  16: { q: "The main responsibility of the Join Server is:", opts: ["Storing the root key and processing the join request, deriving the session keys", "Routing the payload to the end customer", "Scheduling the receive windows", "Assigning radio channels"], exp: "The Join Server holds NwkKey/AppKey (or AppKey in 1.0.x), validates the Join-Request MIC, generates the Join-Accept and delivers the network key to the NS and the AppSKey to the AS. It can be an entity separate from the network operator." },
  17: { q: "What distinguishes passive roaming from handover roaming?", opts: ["Passive roaming only works in Class C", "In passive roaming the visited NS acts as fNS and the sNS retains MAC control", "Handover roaming does not require a commercial agreement", "Passive roaming changes the device's DevAddr"], exp: "The fNS forwards frames to the sNS, usually the hNS in passive roaming. With handover, the visited NS takes over MAC control." },
  18: { q: "The NetID is used to:", opts: ["Identify the network and route traffic between operators", "Uniquely identify the device", "Encrypt the Join-Accept", "Number the frames"], exp: "Type Prefix and NwkID in DevAddr help select routing candidates. The prefix may be shared." },
  19: { q: "Which protocol does the LoRaWAN Backend Interfaces specification describe?", opts: ["The radio interface between node and gateway", "The messaging between NS, JS and AS (and between operators)", "The application payload format", "Beacon synchronization"], exp: "Backend Interfaces (TS002) defines HTTP/JSON messages such as JoinReq, AppSKeyReq, PRStartReq or XmitDataReq between the servers. It does not touch the radio interface." },
  20: { q: "If the operator lacks access to root keys, what keeps application data confidential from its NS?", opts: ["The NS does not have the AppSKey", "The gateway encrypts the traffic with TLS", "The AS forwards over a VPN", "The DevAddr is rotated on every frame"], exp: "The device and AS encrypt and decrypt with AppSKey. Confidentiality depends on keeping it out of the operator’s hands." },
  21: { q: "A Relay in LoRaWAN is used to:", opts: ["Create a mesh between end-devices", "Extend coverage by forwarding frames from nodes without direct reach to the gateway", "Replace the Network Server at isolated sites", "Increase the permitted duty cycle"], exp: "The relay is a LoRaWAN device, often battery-powered, that forwards uplinks and downlinks from nodes in shadow zones (basements, deep indoors). It does not turn the network into a mesh: there is still a single, controlled additional hop." },
  22: { q: "When does a Class A device open its receive windows?", opts: ["Continuously", "Only after each uplink transmission", "Every 128 seconds after the beacon", "When the NS sends a notification"], exp: "In Class A, RX1 opens after transmission and RX2 also opens if RX1 yields no valid frame for the node." },
  23: { q: "In EU868, what are the default values of RECEIVE_DELAY1 and RECEIVE_DELAY2?", opts: ["1 s and 2 s", "5 s and 6 s", "2 s and 4 s", "0.5 s and 1 s"], exp: "RX1 opens 1 s after the end of the uplink and RX2 exactly 1 s later (RECEIVE_DELAY2 = RECEIVE_DELAY1 + 1 s). For the Join-Accept, JOIN_ACCEPT_DELAY1 = 5 s and DELAY2 = 6 s are used." },
  24: { q: "By default, for DR0–DR7 in EU868, RX1 uses:", opts: ["The same channel as the uplink and the same data rate (with RX1DROffset 0)", "Always 869.525 MHz and DR0", "A random channel among the three default ones", "The beacon channel"], exp: "Offset 0 preserves DR in that range. For LR-FHSS check the regional table. DlChannelReq can change the RX1 frequency." },
  25: { q: "What does Class B add over Class A?", opts: ["Scheduled receive windows (ping slots) synchronized by beacon", "Continuous reception", "Higher transmit power", "Additional encryption of the FRMPayload"], exp: "Class B synchronizes the node with beacons transmitted by the gateways every 128 s and opens periodic ping slots. It allows bounded downlink latency with a power consumption between A and C." },
  26: { q: "The beacon period in Class B is:", opts: ["30 s", "64 s", "128 s", "256 s"], exp: "The beacon interval is 128 s, divided into a reserved window, the beacon window and a guard time. Within each period the node opens between 1 and 128 ping slots according to the negotiated periodicity (2^(7−k))." },
  27: { q: "A Class C device:", opts: ["It listens continuously in RXC except while transmitting or in RX1", "Only listens after each uplink", "Does not need to open RX1", "Requires beacons to operate"], exp: "RXC normally uses RX2 settings. Continuous listening draws substantial power, though temporary battery operation is possible." },
  28: { q: "Which class must every LoRaWAN device support?", opts: ["Class A", "Class B", "Class C", "Classes A and C"], exp: "Class A is the mandatory base mode. B and C are optional extensions, and a device can temporarily switch to Class C (for example, during a FUOTA campaign) and return to A." },
  29: { q: "How many minutes of beaconless operation must a Class B node support at minimum?", opts: ["15", "60", "120", "240"], exp: "When beacons are lost, the node widens its windows to allow for drift. It must sustain this for at least 120 minutes. Switching to Class A depends on loss of synchronization." },
  30: { q: "What is the essential difference between OTAA and ABP?", opts: ["ABP is more secure because it exchanges no messages", "ABP does not use encryption", "OTAA only works in Class C", "OTAA dynamically negotiates DevAddr and session keys on every join"], exp: "OTAA establishes a session through join. ABP uses a pre-provisioned address and session keys." },
  31: { q: "How many bytes does the MIC of a LoRaWAN frame occupy, and with which algorithm is it computed?", opts: ["2 bytes, CRC-16", "4 bytes, AES-128 CMAC", "8 bytes, HMAC-SHA256", "4 bytes, CRC-32"], exp: "The Message Integrity Code is 4 bytes obtained with AES-128 in CMAC mode over the whole frame. Payload encryption uses AES-128 in CTR mode, with different keys." },
  32: { q: "In LoRaWAN 1.0.x, which session keys are derived from the AppKey during the join?", opts: ["NwkSKey and AppSKey", "FNwkSIntKey and SNwkSIntKey", "NwkSEncKey and JSIntKey", "Only the AppSKey"], exp: "In 1.0.x the only root key is the AppKey, from which NwkSKey (integrity and MAC commands) and AppSKey (application payload encryption) are derived. In 1.1 there are two root keys, NwkKey and AppKey, and four session keys." },
  33: { q: "Which fields make up the Join-Request payload in 1.1?", opts: ["DevAddr, FCnt and MIC", "NetID, DevAddr and CFList", "Encrypted AppKey and DevEUI", "JoinEUI, DevEUI and DevNonce"], exp: "JoinEUI (formerly AppEUI), DevEUI and DevNonce total 18 B. MHDR and MIC bring it to 23 B. In 1.0.x JS functions may be integrated." },
  34: { q: "The Join-Accept is cryptographically protected:", opts: ["With the newly derived NwkSKey", "The server applies AES decryption and the node recovers the message with AES encryption", "With TLS between gateway and node", "It is not protected, it is sent in the clear"], exp: "The key is AppKey in 1.0.x, NwkKey for a regular 1.1 join and JSEncKey for a rejoin response." },
  35: { q: "Which optional fields can the Join-Accept include in addition to JoinNonce, NetID, DevAddr, DLSettings and RxDelay?", opts: ["The AppSKey in the clear", "The device's DevEUI", "A 16-byte CFList with frequencies or masks depending on region and version", "The list of nearby gateways"], exp: "The optional CFList occupies 16 bytes and allows the server to communicate additional channels (in EU868, up to five more frequencies) or channel masks depending on the region. Without it the Join-Accept payload is 12 bytes; with it, 28." },
  36: { q: "In LoRaWAN 1.0.4 and 1.1, DevNonce must be:", opts: ["A new random value on each attempt", "Derived from the FCntUp", "The same value programmed at the factory", "A monotonically incrementing counter that never repeats"], exp: "It was random in 1.0.3. In 1.0.4 and 1.1 it is a persistent counter. The server rejects repeated or lower values." },
  37: { q: "What is the greatest operational risk of using ABP?", opts: ["That the node cannot use ADR", "That it does not support Class A", "That the payload cannot be encrypted", "That a device reset resets the frame counters and the server discards the frames"], exp: "With ABP the counters live in non-volatile memory; if they are lost on reset, the NS interprets them as replays and discards the frames. Disabling the counter check as a workaround opens the door to replay attacks." },
  38: { q: "In LoRaWAN 1.1, which key protects the integrity of uplinks from the perspective of the serving Network Server?", opts: ["AppSKey", "SNwkSIntKey", "NwkSEncKey", "JSEncKey"], exp: "1.1 splits network integrity: FNwkSIntKey (forwarding) and SNwkSIntKey (serving) generate a 4-byte MIC in two halves, which allows roaming without giving up full control. NwkSEncKey encrypts the MAC commands." },
  39: { q: "A replay attack on uplinks is prevented mainly by:", opts: ["The Sync Word", "The FCntUp frame counter verified by the server", "The physical-layer CRC", "Channel rotation"], exp: "The NS checks FCntUp and MIC. A legitimate retransmission can reuse the counter, but the application should receive the payload only once." },
  40: { q: "What is the correct order of the PHYPayload fields?", opts: ["MHDR | MACPayload | MIC", "Preamble | MIC | MACPayload", "MHDR | MIC | MACPayload", "FHDR | MHDR | MIC"], exp: "PHYPayload = MHDR (1 byte) + MACPayload + MIC (4 bytes). In turn, MACPayload = FHDR + FPort (optional) + FRMPayload (optional)." },
  41: { q: "Which MType value corresponds to an Unconfirmed Data Up?", opts: ["000", "110", "100", "010"], exp: "010 marks an unconfirmed uplink. 110 is reserved in 1.0.x and denotes Rejoin-Request in 1.1." },
  42: { q: "An FPort field with value 0 indicates that:", opts: ["The frame is empty", "The FRMPayload contains only MAC commands", "It is certification traffic", "The port is reserved by the manufacturer"], exp: "FPort = 0 means the FRMPayload carries MAC commands encrypted with the network key. Ports 1–223 are application ports, 224 is reserved for the certification test protocol and 225–255 are reserved for uses defined by the LoRa Alliance, such as 226 for Relay." },
  43: { q: "How many bytes does the FOpts field occupy at most?", opts: ["8", "32", "16", "15"], exp: "FOpts admits up to 15 bytes of piggybacked MAC commands inside the FHDR, unencrypted in 1.0.x. If they do not fit, they must be sent in the FRMPayload with FPort 0, and in that case there can be no application data in the same frame." },
  44: { q: "The FHDR is composed of:", opts: ["DevEUI, FCnt and FCtrl", "JoinEUI, DevNonce and FCtrl", "MHDR, FPort and MIC", "DevAddr, FCtrl, FCnt and FOpts"], exp: "DevAddr (4 B), FCtrl (1), FCnt (2) and FOpts (0–15). In 1.0.4 and 1.1 only the low 16 bits of a 32-bit counter are sent." },
  45: { q: "On uplink, ADR=1 in FCtrl means:", opts: ["The server forces a channel change", "The device allows the network to manage its data rate and power", "The frame requires confirmation", "There are pending MAC commands"], exp: "The node allows DR and power adjustments. On a 1.1 downlink, ADR=1 means the NS can currently manage ADR." },
  46: { q: "On a 1.0.4 or 1.1 uplink, how is the 32-bit counter recovered when FCnt carries only 16 bits?", opts: ["The server reconstructs the upper 16 bits by following the sequence and detecting the rollover", "The node sends the upper 16 bits in the FPort", "The counter is reset every 65536 frames", "Two consecutive frames are used"], exp: "Only the lower 16 bits are transmitted to save air time; both ends keep the 32 bits and the server infers the rollover. That full counter is used in the MIC computation and in the encryption block." },
  47: { q: "In a frame with application data, which key encrypts the FRMPayload?", opts: ["AppSKey", "NwkSKey", "AppKey", "JSIntKey"], exp: "If FPort > 0, the FRMPayload is encrypted with the AppSKey. If FPort = 0 (MAC commands), it is encrypted with the NwkSKey in 1.0.x or the NwkSEncKey in 1.1." },
  48: { q: "A Confirmed Data Up implies that:", opts: ["The server must respond with a downlink carrying the ACK bit", "The gateway sends an immediate acknowledgement", "The frame is always retransmitted three times", "The node switches to Class C"], exp: "The ACK travels in the ACK bit of the FCtrl of a downlink, which may be an empty frame or carry data. Confirmed messages consume the gateway's downlink budget and their massive use saturates network capacity." },
  49: { q: "Which MAC command does the device use to learn the link quality and the number of gateways that hear it?", opts: ["DevStatusReq", "LinkADRReq", "LinkCheckReq", "RXParamSetupReq"], exp: "LinkCheckReq (CID 0x02) is sent by the node; the LinkCheckAns response returns the demodulation margin in dB and the number of gateways that received the frame. It is the basic coverage diagnostic tool from the node side." },
  50: { q: "The LinkADRReq command allows the server to adjust:", opts: ["Only the data rate", "DR, power, channel mask and total transmissions per uplink", "The beacon period", "The RX1 delay"], exp: "NbTrans includes the first transmission. With ADR enabled, LinkADRAns reports checks separately and settings apply together." },
  51: { q: "In EU868, the default values of ADR_ACK_LIMIT and ADR_ACK_DELAY are:", opts: ["32 and 16", "64 and 32", "16 and 8", "128 and 64"], exp: "With ADR enabled in 1.1, defaults are 64 uplinks without a downlink for ADRACKReq and 32 more to restore power if reduced. Steps depend on minimum DR, power and enabled channels." },
  52: { q: "Which command returns the device's battery level and demodulation SNR?", opts: ["DevStatusReq / DevStatusAns", "LinkCheckReq / Ans", "DeviceTimeReq / Ans", "DutyCycleReq"], exp: "DevStatusAns includes battery (0 external, 1–254 level, 255 unknown) and signed SNR of the last reception." },
  53: { q: "DeviceTimeReq is used to:", opts: ["Synchronize the end-device clock with the network's GPS time", "Adjust the RX2 timer", "Request the beacon period", "Schedule a deferred downlink"], exp: "DeviceTimeReq/Ans (0x0D, since 1.0.3) returns the network time referenced to GPS. It is the usual mechanism for an end-device to enter Class B or synchronize timestamps without its own GPS." },
  54: { q: "The DutyCycleReq command imposes:", opts: ["An aggregated duty-cycle limit on the device", "The regulatory duty cycle of the band", "A maximum number of retransmissions", "The time between beacons"], exp: "MaxDCycle can add an aggregate limit. A value of 0 removes that extra constraint while regional limits still apply." },
  55: { q: "What happens if ADR is enabled on a mobile device?", opts: ["It works better than on a fixed one", "It has no effect at all", "The server detects it and disables it by itself", "It may get stuck at a high data rate and lose coverage when it moves"], exp: "ADR assumes stable radio conditions. For mobile devices the recommendation is to disable it and set a conservative data rate, or rely on network mechanisms that react quickly to link loss." },
  56: { q: "In supported dynamic plans, NewChannelReq can:", opts: ["Defining the frequency and data-rate range of an additional channel", "Changing the RX2 channel", "Adding a gateway to the end-device's list", "Modifying the Sync Word"], exp: "NewChannelReq (0x07) creates or deletes uplink channels by indicating frequency and DRRange. To modify the downlink frequency of an existing channel, DlChannelReq (0x0A) is used, and RXParamSetupReq (0x05) changes RX2 and the RX1DROffset." },
  57: { q: "In 1.1, what does NbTrans in LinkADRReq specify?", opts: ["The number of gateways required", "The number of ping slots", "The number of active channels", "The planned total transmissions per uplink, confirmed or unconfirmed"], exp: "NbTrans=1 means a single transmission. The sequence can end early, for example on receiving the ACK for a confirmed uplink." },
  58: { q: "What are the three mandatory default channels in EU868?", opts: ["868.1 / 868.3 / 868.5 MHz", "868.0 / 868.2 / 868.4 MHz", "869.4 / 869.5 / 869.6 MHz", "867.1 / 867.3 / 867.5 MHz"], exp: "Every EU868 device must implement 868.1, 868.3 and 868.5 MHz with DR0–DR5. Additional channels arrive via the CFList in the Join-Accept or via NewChannelReq." },
  59: { q: "In EU868, which data rate corresponds to SF7 with 125 kHz bandwidth?", opts: ["DR0", "DR3", "DR5", "DR6"], exp: "In EU868: DR0=SF12, DR1=SF11, DR2=SF10, DR3=SF9, DR4=SF8, DR5=SF7 (all at 125 kHz), DR6=SF7/250 kHz and DR7=FSK 50 kbps." },
  60: { q: "The default RX2 parameters in EU868 are:", opts: ["868.5 MHz and DR5", "868.1 MHz and DR0", "867.9 MHz and DR3", "869.525 MHz and DR0"], exp: "RX2 uses 869.525 MHz with DR0 (SF12/125 kHz) by default. That frequency lies in a sub-band with a 10% duty cycle and higher power, intended for downlink." },
  61: { q: "With evenly spaced transmissions, a 1% duty cycle means:", opts: ["Only 1% of the channels can be used", "After transmitting for 1 s you must wait about 99 s in that sub-band", "1% of the frames can be confirmed", "Radiated power is limited to 1%"], exp: "The limit covers cumulative occupancy. With uniform spacing, 1 s of transmission per 100 s leaves 99 s idle." },
  62: { q: "In US915, the uplink channel plan includes:", opts: ["8 channels of 125 kHz", "72 channels of 250 kHz", "16 channels of 250 kHz", "64 channels of 125 kHz plus 8 of 500 kHz"], exp: "US915 defines 64 channels of 125 kHz starting at 902.3 MHz with 200 kHz spacing (DR0–DR3) and 8 channels of 500 kHz starting at 903.0 MHz (DR4), plus 8 downlink channels of 500 kHz starting at 923.3 MHz." },
  63: { q: "In US915, what does FCC FHSS require for a 20 dB bandwidth below 250 kHz?", opts: ["A dwell-time limit and frequency hopping", "A limit on frames per day", "A ban on downlink", "A restriction to Class A"], exp: "In US915, FHSS with a 20 dB bandwidth below 250 kHz requires at least 50 channels and allows up to 400 ms total per frequency in 20 s. Hybrid systems and DTS have separate rules." },
  64: { q: "At EU868 DR0 without FOpts, what is the maximum application payload?", opts: ["11 bytes", "115 bytes", "51 bytes", "242 bytes"], exp: "EU868 without FOpts or repeater compatibility requirements allows 51 B at DR0–DR2, 115 at DR3 and 242 at DR4–DR7. FOpts takes space and LR-FHSS (DR8–DR11) has separate limits." },
  65: { q: "The document that defines the frequency plans per region is called:", opts: ["LoRaWAN Link Layer Specification", "Backend Interfaces", "Regional Parameters (RP002)", "LoRaWAN Certification Protocol"], exp: "The Link Layer (TS001) defines the protocol, and Regional Parameters (RP002) specifies frequencies, data rates, powers, delays and restrictions for EU868, US915, AS923, AU915, IN865, KR920, RU864, CN470 and more." },
  66: { q: "AS923 is characterized by:", opts: ["A plan identical to EU868", "A configurable frequency offset in several groups (AS923-1 to -4)", "Not supporting OTAA", "Operating at 2.4 GHz"], exp: "AS923 is defined as a base plan with frequency offsets that produce several regional groups depending on the country, and in some markets dwell time applies in addition to local duty-cycle restrictions." },
  67: { q: "When planning a deployment, the main advantage of installing the gateway antenna at a greater height is:", opts: ["Reducing the gateway's power consumption", "Allowing more spreading factors", "Increasing the radiated power", "Improve line of sight and clearance of the first Fresnel zone"], exp: "Height improves the line of sight and clears the first Fresnel zone, which dominates the losses on long links. Gaining height usually pays off more than increasing antenna gain, and it also reduces the need for high SFs." },
  68: { q: "In EU868 the usual radiated power limit for an end-device in the default bands is:", opts: ["25 mW (14 dBm ERP)", "500 mW", "100 mW in all sub-bands", "1 W"], exp: "The default bands allow 25 mW ERP, that is 14 dBm ERP (16 dBm EIRP). Some sub-bands, such as 869.4–869.65 MHz used for RX2, allow 500 mW with a 10% duty cycle." },
  69: { q: "FUOTA in LoRaWAN relies on a set of application-layer packages that include:", opts: ["Clock synchronization, multicast setup and fragmented block transport", "A new dedicated MType", "A specific Class D", "A reserved channel at 870 MHz"], exp: "FUOTA combines Application Layer Clock Synchronization, Remote Multicast Setup, Fragmented Data Block Transport and Firmware Management, over reserved application ports. Delivery is usually done in multicast with the end-device temporarily switched to Class B or C." },
  70: { q: "Network-based geolocation in LoRaWAN usually relies on:", opts: ["TDoA with precise timestamps synchronized across gateways", "RSSI triangulation only", "The position field of the FHDR", "Querying the Join Server"], exp: "TDoA compares arrival times at multiple gateways. GNSS is a common way to synchronize them." },
  71: { q: "With a duty-cycle-limited half-duplex gateway, what suggests downlink saturation?", opts: ["An increase in confirmed frames without ACK and in the gateway's duty cycle", "An increase in the average SNR", "A drop in the number of joins", "A reduction in the average time on air"], exp: "The gateway is subject to its own duty-cycle limit and cannot receive while transmitting. An excess of confirmed frames or MAC commands exhausts that budget: ACKs are lost, the end-device retransmits and the congestion feeds back on itself." },
  72: { q: "The LoRaWAN Certified program mainly provides:", opts: ["Verification that the device complies with the protocol and the regional parameters", "A coverage guarantee", "A spectrum usage license", "The DevEUI assignment"], exp: "Certification validates the device's behavior against the specification and the regional parameters using authorized test benches. It does not replace regulatory certification (CE/RED, FCC) nor guarantee field performance." },
  73: { q: "To maximize the battery life of a sensor reporting hourly, the most effective measure is usually:", opts: ["Always using confirmed frames", "Fixing SF12 to be safe", "Reducing time on air through ADR and compact payloads", "Increasing NbTrans to 3"], exp: "Consumption is dominated by radio-active time. Lowering the SF with ADR, compressing the payload and avoiding unnecessary confirmations reduces the time on air and, with it, the energy per message and the spectrum occupancy." },
  74: { q: "When sizing the capacity of a cell, why do nodes at SF12 impose a disproportionate penalty?", opts: ["They use more channels", "They occupy the channel much longer than SF7 for the same payload and BW", "They require additional downlinks", "They force the gateway to change band"], exp: "From SF7 to SF12, Tsym increases 32-fold. With 12 application bytes on uplink and no FOpts (125 kHz, CR 4/5), airtime rises from 62 to 1,483 ms, about 24-fold." },
  75: { q: "Which modulation, other than LoRa and LR-FHSS, does LoRaWAN support at some data rates?", opts: ["OFDM", "DSSS", "QPSK", "FSK (GFSK)"], exp: "In EU868, DR7 uses FSK at 50 kbit/s. A DR index identifies a configuration and need not rank speeds." },
  76: { q: "At what bit rate does the LoRaWAN FSK mode operate?", opts: ["1,200 bit/s", "9,600 bit/s", "250,000 bit/s", "50,000 bit/s"], exp: "The FSK settings table fixes a bit rate of 50,000 bit/s, with a frequency deviation of 25 kHz and a receive bandwidth of 50 kHz." },
  77: { q: "Which CRC does the LoRaWAN FSK physical layer use?", opts: ["Reed-Solomon", "AES-128 CMAC", "Whitening only", "CRC-16-CCITT"], exp: "The CRC-16-CCITT is computed over the length and content of the PHYPayload. Whitening coding avoids non-uniform power distributions, but does not protect integrity." },
  78: { q: "How many physical channels are available for a 1.523 MHz LR-FHSS transmission?", opts: ["35", "128", "86", "60"], exp: "The 25.4 kHz grid provides 60 channels. The hop count depends on frame length." },
  79: { q: "What physical bit rate does LR-FHSS offer with coding rate 2/3?", opts: ["162 bit/s", "5,470 bit/s", "325 bit/s", "980 bit/s"], exp: "LR-FHSS offers 162 bit/s at CR 1/3 and 325 bit/s at CR 2/3. For comparison, LoRa DR0 in EU868 is around 250 bit/s." },
  80: { q: "In the physical structure of a LoRa packet, what comes immediately after the preamble?", opts: ["The CRC", "The PHDR_CRC", "The PHYPayload", "The Synchronization Word"], exp: "The order is: preamble, Sync Word, PHDR (physical header), PHDR_CRC, PHYPayload and CRC (uplink only)." },
  81: { q: "Class B beacons are transmitted in:", opts: ["Explicit header mode with CRC", "LR-FHSS", "FSK with whitening", "Implicit header mode, with fixed length"], exp: "In implicit mode neither PHDR nor PHDR_CRC is sent: all receivers know the fixed length of the beacon in advance." },
  82: { q: "Which coding rate does LoRaWAN conformance require in LoRa mode?", opts: ["Fixed 4/8", "Variable according to ADR", "Fixed 4/5", "It depends on the bandwidth"], exp: "Although the LoRa chip supports several coding rates, LoRaWAN requires a fixed 4/5 in both uplink and downlink to be compliant." },
  83: { q: "How must a device configure IQ polarity on uplink versus downlink?", opts: ["The same in both directions", "Random", "Inverted in both", "Not inverted on uplink, inverted on downlink"], exp: "Inverting the IQ polarity of the downlink prevents an end-device from mistakenly listening to the transmissions of other end-devices as if they were network traffic." },
  84: { q: "The 'repeater-compatible payload size' in RP002 is defined because:", opts: ["It only affects beacons", "Repeaters duplicate the CRC", "It changes the spreading factor", "A repeater encapsulates the original frame adding up to 20 bytes of metadata"], exp: "In order not to exceed the 250-byte MACPayload maximum when encapsulating, the 'repeater compatible' payload tables reserve margin for that metadata." },
  85: { q: "In LR-FHSS, what mainly determines the payload time on air?", opts: ["The spreading factor", "The number of preambles", "The hopping bandwidth", "The coding rate (1/3 or 2/3) and the payload length"], exp: "LR-FHSS does not use SF: the payload time on air is computed from the coding rate and the number of bytes, with a separate repeated physical header." },
  86: { q: "Which field of the LoRa PHDR in explicit mode specifies, among other things, the payload length?", opts: ["The Sync Word", "The preamble", "The PHDR itself, which also indicates the coding rate and the presence of a CRC", "The PHYPayload"], exp: "The PHDR is inserted by the radio transceiver itself, not by the LoRaWAN stack, and is protected by its own PHDR_CRC." },
  87: { q: "For LoRaWAN data frames using LoRa modulation, which direction carries a physical payload CRC?", opts: ["Downlink only", "Both uplink and downlink equally", "Uplink only; LoRaWAN downlinks do not carry it", "Neither uplink nor downlink"], exp: "Downlink omits that CRC. The MIC protects network MAC integrity and alone cannot guarantee application authenticity against the NS." },
  88: { q: "Which LoRaWAN modulation uses no spread spectrum, neither chirps nor frequency hopping?", opts: ["LoRa", "LR-FHSS", "FSK (GFSK)", "All of them use chirps"], exp: "FSK is a classic narrowband modulation; LoRa uses chirps and LR-FHSS combines spread spectrum with fast frequency hopping." },
  89: { q: "Which backend message does the Network Server use to start forwarding an uplink in passive roaming?", opts: ["JoinReq", "AppSKeyReq", "PRStartReq", "RejoinReq"], exp: "PRStartReq/PRStartAns are part of the Passive Roaming Start messages between the visited fNS and the home sNS." },
  90: { q: "In the Network Reference Model (NRM) of Backend Interfaces, which server keeps the Device Profile, the Service Profile and the Routing Profile?", opts: ["The Forwarding NS", "The Serving NS", "The Home NS", "The Visited NS"], exp: "The hNS is where the device's provisioning information and its relationship with the Join Server live; the other NSs only take part in roaming." },
  91: { q: "What distinguishes the Forwarding NS from the Serving NS?", opts: ["The sNS does not take part in roaming", "There is no difference, they are synonyms", "The fNS only exists in Class B", "The fNS manages the radio gateways; the sNS controls the MAC layer"], exp: "When fNS and sNS are different, they are under a roaming agreement: the fNS forwards frames from its gateways and the sNS maintains the device session." },
  92: { q: "The unique identifier of a Network Server in Backend Interfaces is:", opts: ["The NetID", "The JoinEUI", "The DevAddr", "The NSID (EUI-64)"], exp: "Each NS has its own NSID and may be configured with one or more NetIDs, which identify the network to the devices." },
  93: { q: "Which NetID values do not require a request to the LoRa Alliance?", opts: ["Any NetID below 0x000010", "Type 7 NetIDs", "All NetIDs are free to use", "The values 0x000000 and 0x000001, reserved for experimental networks or networks without roaming"], exp: "Apart from those two reserved values, a network that wants to roam needs a unique NetID assigned by the LoRa Alliance." },
  94: { q: "The Type field of the NetID (the 3 most significant bits) determines:", opts: ["The supported LoRaWAN version", "Whether the network supports Class B", "The network's country", "The length of the ID field and therefore the network size it can address"], exp: "Three bits allow eight types (0 to 7), with different bit allocations for network and device." },
  95: { q: "Which Backend Interfaces record documents roaming activations?", opts: ["Network Traffic Record", "Session Report", "Network Activation Record", "Join Log"], exp: "The Network Activation Record is generated at activation; the subsequent traffic is summarized in the Network Traffic Record." },
  96: { q: "Which profile describes the device's capabilities (supported class, LoRaWAN version, activation type) in Backend Interfaces?", opts: ["Service Profile", "Routing Profile", "Device Profile", "Network Profile"], exp: "The Service Profile describes what the customer subscribes to (traffic limits, quality), whereas the Device Profile describes the device itself." },
  97: { q: "The Routing Profile in Backend Interfaces mainly defines:", opts: ["The session keys", "The regional frequency plan", "Information to establish the data plane between NS and AS, including AS-ID", "The beacon interval"], exp: "AS-ID identifies the application server with which the NS exchanges data." },
  98: { q: "How does a device's passive roaming end according to Backend Interfaces?", opts: ["It never ends explicitly", "Automatically every 24 hours", "With a Passive Roaming Stop procedure initiated by the fNS or the sNS", "When the device changes class"], exp: "Both the visited NS and the home NS can terminate the passive roaming agreement explicitly, not only by expiration." },
  99: { q: "The 'Periodic Recovery' mechanism of Backend Interfaces relies on:", opts: ["The LinkCheckReq command", "The original Join-Request repeated", "Physically resetting the device", "The device periodically transmitting a Rejoin-Request type 1 in case the sNS has lost its state"], exp: "It is the way to recover connectivity if the Network Server completely loses the session context of a 1.1 device." },
  100: { q: "The 'Rekeying and DevAddr Reassignment' of Backend Interfaces relies on:", opts: ["The LinkCheckReq command", "Physically resetting the device", "The Rejoin-Request type 2, handled without disconnecting the device", "The original Join-Request"], exp: "It allows renewing the keys or reassigning the DevAddr of an active device without interrupting its application traffic." },
  101: {
    q: "The 'Key Transport Security' section of Backend Interfaces deals with:",
    opts: [
      "Authenticating the application's end user",
      "Encrypting the application FRMPayload",
      "Signing the firmware in a FUOTA campaign",
      "Protecting the delivery of session keys between the Join Server, Network Server and Application Server"
    ],
    exp: "Session keys travel between servers over channels that must guarantee authenticity, integrity and confidentiality, not just over the radio link."
  },
  102: {
    q: "The 'Result Codes' section of Backend Interfaces defines:",
    opts: [
      "The device class codes",
      "The region codes",
      "The result codes returned by backend messages (success, error, etc.)",
      "The codes that make up the MIC"
    ],
    exp: "Every HTTP/JSON message between servers can be answered with a standardized ResultCode in addition to its specific payload."
  },
  103: {
    q: "In Backend Interfaces, the tables in the document are normative; what are the figures?",
    opts: [
      "Normative as well",
      "They replace the tables",
      "They apply only to 1.0 devices",
      "Informative"
    ],
    exp: "The document convention distinguishes tables (mandatory) from figures (illustrative), as in most LoRa Alliance specifications."
  },
  104: {
    q: "Who negotiates the commercial and technical agreement that enables roaming between two operators?",
    opts: [
      "The end-device itself",
      "The Join Server, automatically",
      "The LoRa Alliance, on every connection",
      "It is handled out of band between the operators; Backend Interfaces only defines the technical messaging"
    ],
    exp: "The specification standardizes how roaming messages are exchanged, not the commercial terms of the agreement between networks."
  },
  105: {
    q: "What does it imply that the link between the gateway and the Network Server is not covered by Backend Interfaces?",
    opts: [
      "The gateway cannot be monitored",
      "Gateways cannot connect to third-party networks",
      "Each gateway manufacturer may use its own packet forwarder protocol",
      "The Network Server cannot receive frames"
    ],
    exp: "Backend Interfaces standardizes NS-JS, JS-AS and NS-NS; the gateway-NS segment is out of its scope, hence the variety of packet forwarders."
  },
  106: {
    q: "What happens if a Class A device receives nothing in RX1 or RX2?",
    opts: [
      "It automatically retries the uplink",
      "It sends a Rejoin-Request",
      "It switches to Class B",
      "It turns off the radio until its next uplink"
    ],
    exp: "Class A has no guaranteed downlink: if nothing arrives in either of the two windows, the node goes back to sleep."
  },
  107: {
    q: "Which kinds of ping slot can Class B support?",
    opts: [
      "Unicast only",
      "Multicast only",
      "Unicast and multicast",
      "Uplink only"
    ],
    exp: "Each address can have its own schedule. Multicast data frames are unconfirmed."
  },
  108: {
    q: "The classB bit of FCtrl in an uplink indicates:",
    opts: [
      "That MAC commands are pending",
      "That the frame is confirmed",
      "The node operates in Class B and listens in ping slots",
      "That the beacon has been lost"
    ],
    exp: "ClassB occupies uplink bit 4 and signals ping slot availability. ADR occupies bit 7."
  },
  109: {
    q: "Which mechanism prevents two gateways from transmitting the same beacon at different instants?",
    opts: [
      "Only one gateway per cell may transmit beacons",
      "The Network Server delays one of the two",
      "Precise gateway synchronization to a common reference such as GPS",
      "It is not needed; beacons do not collide"
    ],
    exp: "Beacon accuracy depends on all gateways in the network sharing the same time reference, typically GPS."
  },
  110: {
    q: "In Class B under 1.0.4, what is FPending used for when incompatible unicast and multicast ping slots overlap?",
    opts: [
      "The node must retry the uplink",
      "The beacon has been lost",
      "To decide which slot has listening priority",
      "The ping slot has expired"
    ],
    exp: "The node uses the FPending state per address to resolve conflicts between already scheduled slots."
  },
  111: {
    q: "In Class C, which window replaces RX2 when the node is neither transmitting nor in RX1?",
    opts: [
      "RX1, permanently",
      "An RX3 window exclusive to Class C",
      "None; Class C adds no windows",
      "RXC, with the same parameters as RX2"
    ],
    exp: "RXC reuses the RX2 configuration but is kept open continuously, except while transmitting and during RX1."
  },
  112: {
    q: "In LoRaWAN 1.1, which MAC exchange signals and confirms a switch between Classes A and C?",
    opts: [
      "ClassCReq",
      "ClassSwitchReq",
      "DeviceModeInd / DeviceModeConf",
      "FUOTAModeReq"
    ],
    exp: "The node sends DeviceModeInd and the network replies with DeviceModeConf. Class B uses other mechanisms."
  },
  113: {
    q: "Into which intervals is the 128 s beacon period of Class B divided?",
    opts: [
      "Uplink and downlink in equal parts",
      "Only consecutive ping slots",
      "Beacon reserved, beacon window and beacon guard",
      "RX1 and RX2"
    ],
    exp: "The beacon starts at the beginning of BEACON_RESERVED. The ping slot window follows, then the guard before the next period."
  },
  114: {
    q: "The GwSpecific field of the beacon frame may contain:",
    opts: [
      "The complete channel plan",
      "The AppSKey",
      "The list of active devices in the cell",
      "The gateway's GPS coordinates, or its NetID and GatewayID"
    ],
    exp: "It is information specific to the transmitting gateway, useful for example so that the device can estimate its own position."
  },
  115: {
    q: "From which root key are JSIntKey and JSEncKey derived?",
    opts: [
      "AppKey",
      "NwkSEncKey",
      "AppSKey",
      "NwkKey"
    ],
    exp: "Both derive from NwkKey. JSIntKey also protects the Join-Accept MIC with OptNeg=1 and JSEncKey encrypts rejoin responses."
  },
  116: {
    q: "What is JSIntKey specifically used for?",
    opts: [
      "Encrypting the application FRMPayload",
      "Synchronizing the Class B clock",
      "Deriving the AppSKey",
      "Compute the MIC of type 1 Rejoin-Requests and Join-Accepts with OptNeg=1"
    ],
    exp: "The node and JS derive JSIntKey from NwkKey. It also protects the Join-Accept of a regular negotiated 1.1 join."
  },
  117: {
    q: "What is JSEncKey used for?",
    opts: [
      "Deriving the DevAddr",
      "Signing the initial Join-Request",
      "Encrypting the FOpts field",
      "Encrypting the Join-Accept that answers a Rejoin-Request"
    ],
    exp: "A Join-Accept triggered by a normal Join-Request is encrypted with NwkKey; one triggered by a rejoin is encrypted with JSEncKey."
  },
  118: {
    q: "In LoRaWAN 1.1, when the OptNeg bit of the Join-Accept is set to 0, the device must:",
    opts: [
      "Reject the join",
      "Immediately send a Rejoin-Request type 1",
      "Use NwkKey and AppKey separately anyway",
      "Revert to a single set of keys derived from NwkKey, as in 1.0"
    ],
    exp: "This is the compatibility mechanism for 1.0 Network Servers: FNwkSIntKey, SNwkSIntKey and NwkSEncKey are set to a single, identical value."
  },
  119: {
    q: "What distinguishes the NFCntDown counter from AFCntDown in LoRaWAN 1.1?",
    opts: [
      "NFCntDown is used only in uplink",
      "They are synonyms for the same counter",
      "NFCntDown for absent or zero FPort, AFCntDown for nonzero FPort",
      "AFCntDown exists only in Class B"
    ],
    exp: "A 1.1 session with OptNeg=1 has two downlink counters. A frame without FPort uses the network counter."
  },
  120: {
    q: "What replaces, in LoRaWAN 1.1, the single FCntDwn that existed in 1.0?",
    opts: [
      "It stays the same; it does not change",
      "It is merged with FCntUp",
      "It is removed; there is no downlink counter anymore",
      "It is split into NFCntDown and AFCntDown, one for the network session and one for the application session"
    ],
    exp: "It is a direct consequence of separating the network session (NS) from the application session (AS) in the 1.1 key model."
  },
  121: {
    q: "With a still-valid 1.1 session, what does a type 0 Rejoin-Request allow?",
    opts: [
      "Recover a lost AppKey",
      "Change only the DevAddr without touching the keys",
      "Request a new activation authenticated with SNwkSIntKey",
      "Synchronize the Class B clock"
    ],
    exp: "The NS checks the MIC using the current session and may forward the request to the Join Server. Sending it alone does not change the session."
  },
  122: {
    q: "A Rejoin-Request type 1 differs from type 0 in that:",
    opts: [
      "It carries no anti-replay counter",
      "It can only be transmitted by an ABP device",
      "It includes JoinEUI and DevEUI and uses JSIntKey for the MIC",
      "It changes the device class"
    ],
    exp: "The device computes the MIC with JSIntKey and the JS checks it independently of the NS session keys."
  },
  123: {
    q: "A Rejoin-Request type 2 allows:",
    opts: [
      "Requesting a new Join Server",
      "Restoring a lost DevEUI",
      "Renew keys and update DevAddr while keeping radio settings except for CFList changes",
      "Changing the device's regional plan"
    ],
    exp: "Frame counters reset on accepting the new session. CFList can change the channels."
  },
  124: {
    q: "The RJcount0 counter, used in Rejoin-Request types 0 and 2, is reset to zero:",
    opts: [
      "Every 24 hours",
      "Never",
      "Every time a Join-Accept is successfully processed",
      "When changing class"
    ],
    exp: "It is a 16-bit counter that must never wrap around: if it reaches 2^16−1, the device must stop transmitting that type of rejoin."
  },
  125: {
    q: "Which key is used to compute the MIC of a Rejoin-Request type 0 or 2?",
    opts: [
      "NwkKey",
      "JSIntKey",
      "SNwkSIntKey",
      "AppSKey"
    ],
    exp: "Unlike type 1, which uses JSIntKey, types 0 and 2 are verified by the Network Server with the already established SNwkSIntKey session key."
  },
  126: {
    q: "The ForceRejoinReq command allows the server to:",
    opts: [
      "Block the uplink for a fixed time",
      "Permanently expel the device from the network",
      "Change the device's DevEUI",
      "Force the device to immediately transmit a Rejoin-Request type 0 or 2, with programmable periodicity and retries"
    ],
    exp: "It is the way for the network to proactively initiate a rekeying or a roaming handover, instead of waiting for the device to do it on its own."
  },
  127: {
    q: "The ResetInd/ResetConf command of LoRaWAN 1.1 is intended for:",
    opts: [
      "Any device, both OTAA and ABP",
      "ABP devices that have lost their MAC context in RAM after a reset, without resetting the frame counters",
      "Forcing a new Join-Request",
      "Synchronizing the clock after leaving Class B"
    ],
    exp: "Under ABP the device reports a reset while preserving frame counters. An implementation may also support OTAA."
  },
  128: {
    q: "What is NOT reset by the ResetInd command of an ABP device?",
    opts: [
      "The default radio parameters",
      "The frame counters (uplink and downlink), which are never reset in ABP",
      "The MAC context in RAM",
      "Nothing; everything is reset"
    ],
    exp: "This is the guarantee against replay: even if the device loses its state in RAM, the counters persisted in non-volatile memory keep protecting the session."
  },
  129: {
    q: "The RekeyInd command sent by the device after a successful Join-Accept serves to:",
    opts: [
      "Request a new root key",
      "Confirm to the server that it is already using the new security context, so that it can discard the previous one",
      "Request a class change",
      "Cancel the join in progress"
    ],
    exp: "Until an uplink carrying RekeyInd arrives, the server keeps both the old and the new security context alive."
  },
  130: {
    q: "The Limit_exp parameter of the ADRParamSetupReq command sets ADR_ACK_LIMIT as:",
    opts: [
      "Limit_exp directly, in number of frames",
      "2 raised to the power Limit_exp",
      "Limit_exp multiplied by 64",
      "Always 64; it is not configurable"
    ],
    exp: "Both ADR_ACK_LIMIT and ADR_ACK_DELAY are encoded as powers of two, which allows a wide range to be represented in a single byte."
  },
  131: {
    q: "The JoinReqType field included in the Join-Accept MIC computation serves to:",
    opts: [
      "Define the beacon interval",
      "Indicate the device's language",
      "Select the regional plan",
      "Prevent a Join-Accept intended for one request type from being reused as the answer to another"
    ],
    exp: "By including the request type in the MIC computation, a Join-Accept valid for a Rejoin-Request type 1 cannot serve as a forged answer to another type."
  },
  132: {
    q: "Which JoinReqType value corresponds to an original Join-Request, not to a rejoin?",
    opts: [
      "0x00",
      "0xFF",
      "0x01",
      "0x02"
    ],
    exp: "0x00, 0x01 and 0x02 identify Rejoin-Request types 0, 1 and 2 respectively; 0xFF is reserved for the original Join-Request."
  },
  133: {
    q: "When a Join-Accept answers a Rejoin-Request (type 0, 1 or 2), which key is it encrypted with?",
    opts: [
      "With NwkKey, just like a normal Join-Request",
      "With JSEncKey",
      "With AppSKey",
      "It is not encrypted"
    ],
    exp: "Only the Join-Accept that answers an original Join-Request uses NwkKey; any rejoin triggers the use of JSEncKey."
  },
  134: {
    q: "Which session keys are regenerated after a successful type 2 rejoin with OptNeg=1?",
    opts: [
      "None; type 2 changes nothing",
      "All four session keys",
      "Only the AppSKey",
      "Only the network keys"
    ],
    exp: "AppSKey and the three network keys are renewed. Radio settings persist except for CFList changes."
  },
  135: {
    q: "If the CFList is present after a Rejoin-Request type 2, what happens to the device's channels?",
    opts: [
      "It is ignored; type 2 never changes channels",
      "The CFList overwrites the current channels; if it is absent, they remain unchanged",
      "They always revert to the default channels",
      "The existing channels are duplicated"
    ],
    exp: "This differs from the behavior after a Join-Request or a type 0/1 rejoin, where the absence of a CFList does imply reverting to the default channels."
  },
  136: {
    q: "Which element is not part of the Join-Accept according to the 1.1 specification?",
    opts: [
      "The Home_NetID",
      "The JoinNonce",
      "The device's DevEUI",
      "The DLSettings"
    ],
    exp: "The DevEUI does not travel in the Join-Accept: the server already knows it because it arrived in the Join-Request or the rejoin that triggered the response."
  },
  137: {
    q: "The RxDelay field of the Join-Accept follows the same encoding convention as:",
    opts: [
      "The CFListType",
      "The FOpts field",
      "The NetID",
      "The Delay field of the RXTimingSetupReq command"
    ],
    exp: "Reusing the same encoding simplifies implementation: both fields express the same type of delay between TX and RX."
  },
  138: {
    q: "What length can the encrypted Join-Accept have depending on whether it includes a CFList?",
    opts: [
      "Always 16 bytes",
      "16 bytes without CFList, or 32 bytes with CFList",
      "Always 32 bytes",
      "Variable, with no limit"
    ],
    exp: "AES encryption works on 16-byte blocks, so adding the 16-byte CFList exactly doubles the encrypted size."
  },
  139: {
    q: "In the LoRaWAN 1.0 key derivation tree, how many distinct session keys are derived (versus the four in 1.1)?",
    opts: [
      "Four, the same as in 1.1",
      "A single key for everything",
      "Two: NwkSKey and AppSKey",
      "Three"
    ],
    exp: "1.1 adds the split of network integrity into two halves (FNwkSIntKey/SNwkSIntKey) and a MAC-command encryption key (NwkSEncKey), designed for roaming."
  },
  140: {
    q: "What guarantees that a Rejoin-Request type 1 cannot be replayed in a replay attack?",
    opts: [
      "The Sync Word",
      "Encryption of the whole message",
      "The RJcount1 counter, which the Join Server never accepts if it is less than or equal to the last one seen",
      "The duty-cycle limit"
    ],
    exp: "RJcount1 is a separate counter, distinct from RJcount0, and can never wrap around during the device's lifetime."
  },
  141: {
    q: "How often is it recommended to transmit a Rejoin-Request type 1?",
    opts: [
      "Never; only on demand from the server",
      "Every second",
      "Mandatorily once per hour",
      "At least once a month"
    ],
    exp: "It is a low-traffic recovery mechanism: it serves to restore the session if the server loses it completely, not for routine maintenance."
  },
  142: {
    q: "What duty cycle limit does LoRaWAN 1.1 require for type 0 or 2 Rejoin-Requests?",
    opts: [
      "No special limit",
      "Always below 0.1%",
      "A maximum of once per second",
      "The same 1% as the rest of the traffic"
    ],
    exp: "Regardless of the regulatory limit of the sub-band, the specification itself bounds the use of these rejoins so as not to saturate the network."
  },
  143: {
    q: "What happens to the old security context when the server processes a Rejoin-Request and generates a new Join-Accept?",
    opts: [
      "It is discarded immediately",
      "It is kept alongside the new one until the first successful uplink with the new context is received",
      "It is merged with the new one",
      "It is sent back to the device"
    ],
    exp: "It is the same caution applied to a normal Join-Request: the previous context is not abandoned until the new one is confirmed to work."
  },
  144: {
    q: "In LoRaWAN 1.1, if a device joins a Network Server that only supports 1.0, what happens to its keys?",
    opts: [
      "The join always fails",
      "OptNeg is set to 0 and the device derives the keys as in 1.0, making FNwkSIntKey, SNwkSIntKey and NwkSEncKey identical",
      "The device forces 1.1 mode anyway",
      "The AppSKey is lost"
    ],
    exp: "It is the backward-compatibility mechanism that lets a 1.1 device operate unchanged on a network that has not yet migrated."
  },
  145: {
    q: "In Class A, which downlink FCtrl bit indicates more queued data?",
    opts: [
      "ADR",
      "ACK",
      "FPending",
      "ClassB"
    ],
    exp: "FPending is downlink bit 4. Uplink bit 4 is ClassB or reserved depending on version and class. ADRACKReq occupies bit 6."
  },
  146: {
    q: "The ADRACKReq bit in an uplink lets the node:",
    opts: [
      "Indicate that there are MAC commands in FOpts",
      "Request a class change",
      "Request a Rejoin-Request",
      "Ask the server to confirm that it can still hear it, as part of the ADR mechanism"
    ],
    exp: "It is the signal that triggers the ADR backoff if the server does not respond: the node starts to suspect it has lost coverage."
  },
  147: {
    q: "How many bits does the FOptsLen subfield occupy within FCtrl?",
    opts: [
      "2 bits",
      "4 bits",
      "8 bits",
      "6 bits"
    ],
    exp: "4 bits are just enough to encode 0 to 15, the maximum number of bytes that FOpts can carry."
  },
  148: {
    q: "The 1-byte MHDR consists of:",
    opts: [
      "DevAddr and FCtrl",
      "Only the MType",
      "MType (3 bits), RFU (3 bits) and Major (2 bits)",
      "FPort and FOpts"
    ],
    exp: "The 3 RFU bits are reserved for future use; today they do not distinguish any behavior in the frames."
  },
  149: {
    q: "Which Major value identifies the current version of the LoRaWAN frame (R1)?",
    opts: [
      "00",
      "11",
      "01",
      "10"
    ],
    exp: "The Major field has only 2 bits, but so far all published LoRaWAN versions use the same value, 00."
  },
  150: {
    q: "The B0 block used in the uplink MIC computation includes:",
    opts: [
      "Only the DevAddr",
      "A direction byte (Dir), the DevAddr, the FCntUp and the message length",
      "The AppKey in the clear",
      "The NetID"
    ],
    exp: "Building the block with these fields prevents an attacker from reusing a valid MIC by changing the counter or the direction of the frame."
  },
  151: { q: "The Dir field of the encryption block and of the MIC block indicates:", opts: ["The frame direction, 0 for uplink and 1 for downlink", "The antenna direction", "The roaming direction", "Whether the end-device is fixed or mobile"], exp: "Including Dir in the block prevents a captured uplink frame from being reused, with the same counter, as if it were a valid downlink." },
  152: { q: "What is MType 111 (Proprietary) in MHDR reserved for?", opts: ["Proprietary use outside the LoRaWAN standard", "The Join-Accept", "Extended MAC commands", "Multicast traffic"], exp: "It allows a manufacturer to define its own frame format on top of the same PHY, without interfering with the other standardized types." },
  153: { q: "Which field is NOT part of the FHDR of a LoRaWAN frame?", opts: ["The FPort", "The DevAddr", "The FCtrl", "The FCnt"], exp: "The FPort comes after the FHDR, as a separate field of the MACPayload, not as part of the frame header." },
  154: { q: "In the Ai block used to encrypt the FRMPayload, what is the role of the block counter i?", opts: ["It generates a different key stream for each 16-byte block using AES in counter mode", "It numbers the packets on the air", "It determines the spreading factor", "It is only used when encrypting the Join-Accept"], exp: "This is what turns AES into a stream cipher: each payload block is XORed with a different Ai, generated from the counter." },
  155: { q: "How does the downlink MIC computation differ from the uplink one in LoRaWAN 1.1?", opts: ["No difference, the same key and the same block are used", "The downlink uses a single B0 block with SNwkSIntKey; the uplink combines the cmac of two different keys", "The downlink carries no MIC", "The downlink uses the AppSKey for the MIC"], exp: "Splitting the uplink MIC between FNwkSIntKey and SNwkSIntKey is what allows partial verification in roaming scenarios; the downlink does not need it." },
  156: { q: "Which key encrypts the FRMPayload when FPort = 0 on a LoRaWAN 1.1 Network Server?", opts: ["The AppSKey", "The NwkSEncKey", "The NwkKey directly", "It is not encrypted, it is sent in the clear"], exp: "In 1.0.x that same function is fulfilled by the NwkSKey; in 1.1 it is specialized into the NwkSEncKey, separate from the integrity keys." },
  157: { q: "The RXParamSetupAns command separately confirms the acceptance of:", opts: ["RX1DROffset, RX2 data rate and RX2 channel", "Power, data rate and uplink channel", "ADR, duty cycle and class", "FOpts, FPort and FCnt"], exp: "By acknowledging each parameter separately, the server knows exactly which of the three the end-device could not apply." },
  158: { q: "The NewChannelAns command separately confirms:", opts: ["Whether the data rate range was accepted and whether the channel frequency was accepted", "Only whether the channel was created", "The total number of available channels", "The maximum allowed power"], exp: "Like other configuration commands, it separates the acknowledgement of each field to better diagnose a partial rejection." },
  159: { q: "TxParamSetupReq allows the server to adjust:", opts: ["The end-device's maximum EIRP and maximum dwell time, in regions that require it", "The RX2 channel", "The beacon period", "The number of join retries"], exp: "It is only relevant in regions where regulation limits EIRP or imposes a maximum dwell time, as is the case in some AS923 groups." },
  160: { q: "The PingSlotInfoReq command allows a Class B end-device to:", opts: ["Inform the server of its desired ping slot periodicity", "Request the beacon period", "Change the uplink channel", "Request a Rejoin-Request"], exp: "It is the end-device that decides how many ping slots it wants to open per beacon period, within the system limits." },
  161: { q: "The BeaconFreqReq command is used to:", opts: ["Change the frequency on which the end-device expects the beacon", "Request the network time", "Adjust the duty cycle", "Confirm the Join-Accept"], exp: "It is useful in channel plans with beacon frequency hopping, to realign the end-device if it has lost synchronization." },
  162: { q: "RejoinParamSetupReq allows the server to:", opts: ["Configure the periodicity with which the end-device automatically transmits Rejoin-Request type 0", "Force an immediate rejoin", "Change the DevEUI", "Define the number of ADR retries"], exp: "It is the usual way to schedule periodic rejoins; ForceRejoinReq, by contrast, triggers an immediate one on demand." },
  163: { q: "The LinkADRAns command confirms three aspects separately:", opts: ["Data rate, power and RX2 channel", "Power, data rate and channel mask", "FOpts, FPort and FCnt", "Class, band and sync word"], exp: "If any of the three is rejected, the end-device applies none of the proposed changes: LinkADRReq is treated as a whole." },
  164: { q: "Which MAC command has CID 0x03?", opts: ["DutyCycleReq", "LinkADRReq", "RXParamSetupReq", "DevStatusReq"], exp: "LinkADRReq and LinkADRAns share CID 0x03. Direction distinguishes request and answer." },
  165: { q: "Which MAC command corresponds to CID 0x06?", opts: ["NewChannelReq", "DevStatusReq", "RXParamSetupReq", "DlChannelReq"], exp: "DevStatusReq is always initiated by the server to learn the end-device's battery status and SNR." },
  166: { q: "Which CID identifies DlChannelReq?", opts: ["0x07", "0x08", "0x0A", "0x0D"], exp: "DlChannelReq shares its purpose with NewChannelReq (0x07) but is limited to modifying the downlink frequency of an already existing channel." },
  167: { q: "DeviceTimeReq uses the CID:", opts: ["0x0A", "0x0B", "0x0C", "0x0D"], exp: "It is one of the most recent commands in the base series, introduced in LoRaWAN 1.0.3." },
  168: { q: "What is the advantage of setting NbTrans > 1 on a very marginal link?", opts: ["It increases the probability that at least one repetition gets through, at the cost of more time on air and power consumption", "It reduces the node's power consumption", "It eliminates the need for ADR", "It increases the available duty cycle"], exp: "It is a trade-off tool: it improves worst-case reliability, but multiplies spectrum occupancy and energy per message." },
  169: { q: "What data can the NS use to estimate how a node’s link quality changes?", opts: ["Reception statistics including SNR, RSSI and lost frames", "The Rejoin-Request type 1", "The duty cycle limit", "The Sync Word"], exp: "The NS can combine gateway metadata with gaps in FCntUp. LinkCheckAns tells the device the margin for one reception." },
  170: { q: "If an end-device accepts the data rate but rejects the channel mask of a LinkADRReq, what does it finally apply?", opts: ["Only the data rate", "None of the three parameters of the command", "All of them, because the partial rejection does not count", "The region's default channels"], exp: "LinkADRReq is accepted or rejected as an atomic set: there is no partial application of its three fields." },
  171: { q: "What distinguishes RXTimingSetupReq from RXParamSetupReq?", opts: ["The first sets RX1 delay and the second sets RX1DROffset and RX2 frequency and DR", "They are exact synonyms", "The former only applies to Class B", "The latter has no acknowledgement response"], exp: "RX1DROffset helps determine RX1 DR. In supported plans DlChannelReq can change its frequency." },
  172: { q: "The DutyCycleReq command can impose an aggregated duty cycle that is:", opts: ["Less restrictive than the regulatory limit of the sub-band, never more", "More restrictive than the regulatory limit, at the network operator's discretion", "Only applicable to beacons", "Only applicable in Class C"], exp: "MaxDCycle can add an aggregate limit. A value of 0 removes that extra constraint while regional limits still apply." },
  173: { q: "In US915, which SF and BW correspond to DR0?", opts: ["SF7/125 kHz", "SF10/125 kHz", "SF12/500 kHz", "SF8/500 kHz"], exp: "The classic uplink plan uses SF10 to SF7 at DR0–DR3 over 125 kHz. Occupancy conditions depend on FCC mode." },
  174: { q: "In US915, which configuration corresponds to DR4?", opts: ["SF8/500 kHz", "SF7/125 kHz", "SF12/500 kHz", "LR-FHSS"], exp: "DR4 uses SF8 on 500 kHz uplink channels. At fixed SF, wider bandwidth shortens the symbol." },
  175: { q: "Which configuration corresponds to DR8–DR13 in the US915 downlink table?", opts: ["SF10 to SF5 over 125 kHz", "SF12 to SF7 over 500 kHz", "SF12 to SF7 over 125 kHz", "SF10 to SF5 over 250 kHz"], exp: "On downlink, DR8 is SF12 and DR13 is SF7. RP002-1.0.5 also allows optional uplink DR8 at SF5/125 kHz." },
  176: { q: "How is the RX1 channel determined from the uplink channel in US915?", opts: ["It is always channel 0", "Uplink channel modulo 8", "It is chosen at random", "It is the same as the uplink channel"], exp: "The classic plan has 64 uplink channels at 125 kHz and 8 at 500 kHz. The index modulo 8 selects one of eight downlink channels." },
  177: { q: "What range of values does RX1DROffset allow in US915?", opts: ["0 to 3", "0 to 7", "0 to 15", "Only 0"], exp: "Values 4 to 7 are reserved for future use, unlike other regions with different ranges." },
  178: { q: "In US915, what do data rates DR5 and DR6 correspond to?", opts: ["LR-FHSS with 1.523 MHz bandwidth (CR 1/3 and 2/3)", "SF7 and SF8 at 500 kHz", "Downlink-only channels", "Reserved, unused data rates"], exp: "LR-FHSS shares the same 8 channels of 500 kHz as DR4, but with a completely different modulation." },
  179: { q: "How many Class B beacon channels does US915 define, and in what range?", opts: ["8, from 923.3 to 927.5 MHz every 600 kHz", "1 single fixed channel", "64, the same as the uplink", "16 channels"], exp: "They coincide with the 8 data downlink channels: the beacon rotates among them according to the beacon number." },
  180: { q: "How many uplink channels are enabled on a US915 ABP node using the full initial classic channel mask?", opts: ["Only the first 8 channels", "All 72 channels", "None, until it receives NewChannelReq", "Only the 64 channels of 125 kHz"], exp: "The full mask enables 64 channels at 125 kHz and 8 at 500 kHz. The effective mask depends on provisioning and session state." },
  181: { q: "Which pure hopping FCC mode in US915 allows up to +30 dBm with at least 50 channels and a 20 dB bandwidth below 250 kHz?", opts: ["DTS (Digital Transmission System)", "FHSS (Frequency-Hopping Spread Spectrum)", "Hybrid mode", "LBT"], exp: "In US915, FHSS with a 20 dB bandwidth below 250 kHz requires at least 50 channels and allows up to 400 ms total per frequency in 20 s. Hybrid systems and DTS have separate rules." },
  182: { q: "How many dedicated downlink channels does US915 define, and in what frequency range?", opts: ["8 channels, from 923.3 to 927.5 MHz", "64 channels, from 902 to 915 MHz", "16 channels, at 869 MHz", "There are no dedicated downlink channels"], exp: "Unlike EU868, where the downlink reuses the uplink channels, US915 completely separates both directions." },
  183: { q: "AU915 shares a channel structure similar to that of:", opts: ["EU868", "US915, with 64+8 channels and its own frequency offset", "AS923", "CN470"], exp: "Both regions were born from the same fixed-channel philosophy with a wide set of frequencies, adapted to each local regulation." },
  184: { q: "IN865 is characterized, compared with other regions, by:", opts: ["Three default channels in 865–867 MHz and up to 30 dBm EIRP", "Requiring LBT mandatorily", "Defining 96 channels", "Prohibiting the use of OTAA"], exp: "The three initial channels lie in that band. Check the applicable regional revision for duty cycle limits." },
  185: { q: "CN470 stands out from the other regions for:", opts: ["Defining up to 96 channels, with specific downlink plans depending on the antenna type", "Not supporting Class B", "Being identical to EU868", "Using only 500 kHz bandwidth"], exp: "It is the region with the most channels of all those covered by RP002, designed for the Chinese market and its own band restrictions." },
  186: { q: "RU864 is structurally similar to:", opts: ["EU868, with the band shifted", "US915", "AS923", "KR920"], exp: "It shares its channel plan philosophy with EU868, adapted to the spectrum allocation available in Russia." },
  187: { q: "In RP002-1.0.1, what changed for AS923 DR2 with both UplinkDwellTime and DownlinkDwellTime set to zero?", opts: ["It was reduced due to dwell time restrictions", "Maximum MACPayload size increased", "That data rate was removed", "It has never changed"], exp: "With both values zero, maximum MACPayload (M) rose from 59 to 123 B." },
  188: { q: "AS923-4 was added in a revision of RP002 to cover:", opts: ["917-920 MHz, providing coverage for Israel", "A new European country", "The 2.4 GHz band", "South Korea"], exp: "It is an example of how the base AS923 plan is extended with new offset groups as countries are added." },
  189: { q: "EU433 differs from EU868 mainly in:", opts: ["The band, channels and default maximum EIRP", "Not supporting Class B", "Having no duty cycle limit", "Requiring LBT"], exp: "Default MaxEIRP is +12 dBm in EU433 and +16 dBm in EU868." },
  190: { q: "What is the status of CN779-787 in the regional parameters?", opts: ["It is a historical region removed from the regional document", "It is the plan that replaced CN470 nationwide", "It remains active only for Class C", "It is now reserved for satellites"], exp: "The former 779–787 MHz plan has been obsolete since RP002-1.0.4." },
  191: { q: "With sensitivity expressed in dBm, how do you calculate maximum allowable path loss without a fade margin?", opts: ["Conducted power + antenna gains − installation losses − sensitivity", "Conducted power − antenna gains − installation losses − sensitivity", "Conducted power + antenna gains + installation losses − sensitivity", "Conducted power + antenna gains − installation losses + sensitivity"], exp: "In dB, Lmax = Ptx + Gtx + Grx − Linst − S. Subtract actual path loss to obtain the link margin." },
  192: { q: "What does a sustained rise in average SNR in a cell’s gateway reception metadata suggest?", opts: ["More interference in the band", "Better propagation conditions or nodes closer to the gateways", "That the duty cycle has been exhausted", "An increase in collisions"], exp: "Higher SNR means a better signal-to-noise ratio. LinkCheckAns reports demodulation margin and gateway count for one reception." },
  193: { q: "Why does it make no sense to apply ADR during the join process itself?", opts: ["Because the Join-Request is transmitted with a data rate chosen by the node, with no prior feedback from the server", "Because the Join Server explicitly blocks it", "Because ADR only applies to Class C end-devices", "Because Join-Request always uses SF12"], exp: "LinkADRReq operates on an established session. The NS algorithm may use reception history but need not do so." },
  194: { q: "What advantage does deploying several overlapping gateways in the same area provide?", opts: ["Receive diversity: a higher probability that at least one receives each uplink", "It doubles the available duty cycle", "It allows higher transmit power", "It eliminates the need to use ADR"], exp: "It is the usual strategy to improve reliability without raising power or spreading factor, although it does not avoid the downlink duty cycle limit." },
  195: { q: "When planning network capacity, which combination is most limiting for the downlink?", opts: ["Many simultaneous joins with confirmed frames and high spreading factors", "Few end-devices at SF7", "Unconfirmed uplinks in Class A", "End-devices operating in ABP mode"], exp: "Every acknowledgement and every Join-Accept consumes the gateway's downlink budget, which is already the scarcest resource." },
  196: { q: "What role does the fade margin play in a link budget calculation?", opts: ["It compensates for the variability of real propagation compared with the theoretical model", "It replaces the sensitivity calculation", "It determines the allowed duty cycle", "It replaces the antenna gain"], exp: "Without that margin, a link that works on paper can fail intermittently due to rain, vegetation or simple variability of the environment." },
  197: { q: "When migrating end-devices from ABP to OTAA, which risk should be managed first?", opts: ["None, the migration is transparent", "Coordinating the retirement of old counters and keys to avoid session collisions", "The change of frequency band", "The loss of the DevEUI"], exp: "Letting the old ABP session coexist with a new OTAA session without deactivating the former can cause DevAddr or counter conflicts." },
  198: { q: "What does a sustained increase in the number of Rejoin-Request type 1 messages in a network indicate?", opts: ["By itself it proves no fault. Transmission is periodic", "A successful replay attack", "A failure in the physical layer", "A massive class change of the end-devices"], exp: "The node sends type 1 periodically without knowing whether the NS lost state. Check intervals, device counts and responses before diagnosing." },
  199: { q: "Why is it relevant to review DevNonce management on legacy ABP end-devices during a security audit?", opts: ["Because ABP uses neither DevNonce nor Join-Request, so what matters is the persistence of the FCnt, not of the DevNonce", "Because ABP also generates a DevNonce per session", "Because the DevNonce protects the FRMPayload", "Because the DevNonce replaces the AppSKey"], exp: "Confusing the protection mechanisms of OTAA and ABP is a common mistake: in ABP the critical point is the persistence of the frame counters." },
  200: { q: "In 1.0.4 and 1.1, what protects Join-Requests against replay?", opts: ["The Sync Word", "The DevNonce, a monotonic counter verified by the server", "The duty cycle limit", "The physical layer CRC"], exp: "It was random in 1.0.3. In 1.0.4 and 1.1 it is a persistent counter. The server rejects repeated or lower values." },
  201: { q: "In EU868 with a half-duplex gateway and many confirmed uplinks, which capacity should be checked first given ACK demand?", opts: ["The uplink, because it is always scarcer", "The downlink, because the gateway is half-duplex and its duty cycle is shared by all the end-devices in the cell", "Neither, both are unlimited", "It depends only on the number of gateways installed"], exp: "The uplink scales with the number of end-devices because each one has its own regulatory budget; the downlink is shared by all of them through the same gateway, which moreover cannot receive while transmitting." },
  202: { q: "In the Relay mechanism (TS011), who always initiates communication between the end-device and the relay?", opts: ["The relay, with a periodic beacon", "The end-device, by sending a WOR frame", "The Network Server, with a MAC command", "The gateway, when it detects an end-device without coverage"], exp: "The end-device initiates every exchange with a Wake On Radio frame. It wakes the relay up and announces the frequency and data rate of the LoRaWAN frame that follows." },
  203: { q: "What is the long preamble of a WOR frame, up to 1 second, used for?", opts: ["So that several gateways receive the frame at once", "To encrypt the radio parameters of the next frame", "To comply with the sub-band duty cycle", "So that the relay can sleep and listen only at intervals"], exp: "The relay scans the channel periodically and goes back to sleep if there is no activity. A preamble that covers the interval between scans allows one of them to detect it." },
  204: { q: "What does an end-device gain by reaching the synchronized state with its relay?", opts: ["It can shorten the preamble of its next WOR frames", "It no longer needs WOR frames", "It can transmit without respecting the duty cycle", "It receives downlinks directly in RX2"], exp: "The WOR ACK tells it when and how often the relay listens and how accurate its clock is. It can then estimate the next scan and transmit for less time. If accumulated drift exceeds the scan period, it loses that state." },
  205: { q: "Which WOR frame must the relay never answer with a WOR ACK?", opts: ["The one for a Class A uplink from a trusted end-device", "The one received on the second channel", "The one announcing a Join-Request", "The one from an end-device activated by ABP"], exp: "The relay does not acknowledge Join-Request WOR frames. Before the join there is no relay session key yet, so that frame cannot be authenticated." },
  206: { q: "Which key does the Network Server give the relay so that it can authenticate an end-device's WOR frames?", opts: ["AppSKey", "RootWorSKey", "AppKey", "The end-device's NwkSKey"], exp: "WorSIntKey (integrity) and WorSEncKey (encryption) are derived from RootWorSKey. The relay receives neither the end-device's LoRaWAN session keys nor its root keys, so it cannot read or alter its data." },
  207: { q: "After a WOR exchange, when should the end-device open the RXR window?", opts: ["Before RX1, instead of RX1 and RX2", "Continuously until the next uplink", "Only if the uplink was confirmed", "When it has received no valid downlink in RX1 or RX2"], exp: "RXR is added to the Class A windows; it does not replace them. A gateway within range can still answer in RX1 or RX2. If nothing arrives, the end-device waits in RXR for the downlink forwarded by the relay." },
  208: { q: "What value does RP002 set for RXR_DELAY, counted from the end of the end-device's uplink?", opts: ["1 second", "5 seconds", "18 seconds", "128 seconds"], exp: "It is 18 s in all regions. The relay needs that margin to forward the uplink, wait for the network's answer in its own windows and retransmit it." },
  209: { q: "Which FPort do the relay and the Network Server use for forwarded traffic?", opts: ["226", "0", "224", "200"], exp: "LA_FPORT_RELAY is 226 and is reserved for that purpose. Each frame encapsulates a single LoRaWAN frame and is protected with the relay's own network session keys." },
  210: { q: "A relay receives an uplink WOR whose MIC it cannot verify. Which MAC command does it use to tell the network?", opts: ["RelayConfReq", "NotifyNewEndDeviceReq", "UpdateUplinkListReq", "FilterListReq"], exp: "It reports the DevAddr and signal level of the unknown end-device. If the network decides to serve it through that relay, it sends its RootWorSKey with UpdateUplinkListReq. The other three commands travel from the server to the relay." },
  211: { q: "How does a relay limit the number of uplinks it forwards?", opts: ["By forwarding only confirmed uplinks", "By raising the end-device's spreading factor", "By rejecting end-devices without a battery", "With a token bucket system per message type"], exp: "Each forwarded uplink spends one token from every bucket that applies to it, and tokens are replenished every hour up to a maximum. With no tokens left, the relay does not listen to the uplink. The network can remove the limit for a message type. This protects its battery and airtime, although the duty cycle still takes precedence." },
};
