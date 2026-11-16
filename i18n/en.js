window.i18n_en = {
  name: 'Kota Yatagai',
  intro: 'Fourth-year undergraduate student at Keio University',
  fieldLabels: {
    languages: 'Languages',
    protocols: 'Protocols',
  },
  featured: {
    title: 'Featured Projects and OSS Contributions',
    entries: [
      {
        title: 'Live Point-cloud Volumetric Video Streaming over MoQ',
        image: 'assets/point-cloud-streaming.webp',
        imageAlt:
          'Illustration of a point-cloud baseball field with a predicted field of view, showing Moqtopus for transport and PCS for rendering.',
        desc: "I am developing a low-latency point-cloud volumetric video streaming system for free-viewpoint sports viewing. To reduce bandwidth requirements, the system divides a scene into spatial segments and subscribes to MoQ tracks based on the viewer's predicted field of view. I use MoQ's Forward parameter to switch delivery without discarding queued frames, and Subscriber Priority to prioritize nearby segments. I also develop Moqtopus, a C++ MoQ client library built on MsQuic, and PCS, an Unreal Engine plugin that has demonstrated real-time playback of approximately 10 million points per frame at 30 FPS.",
        links: [
          {
            label: 'Moqtopus',
            url: 'https://github.com/yatagai-mm/Moqtopus',
          },
          {
            label: 'PCS',
            url: 'https://github.com/yatagai-mm/pcs',
          },
          {
            label: 'Slide at MoQ Meetup Japan',
            url: 'https://slide.kota-yata.com/moq-meetup-japan/',
          },
        ],
      },
      {
        title: 'Receiver Audio Subscription for Jitsi Meet',
        image: 'assets/audio-subscription.webp',
        imageAlt:
          'Diagram of three clients subscribing to selected audio streams through Jitsi Videobridge.',
        desc: "Jitsi Meet is an open source video conferencing system. I have implemented an audio subscription feature at Jitsi's media-relay server (jitsi-videobridge) so participants in a meeting can choose which audio stream to receive. This mechanism is now used in Jitsi's real-time speech translation, where participants can subscribe to translated audio in their preferred language from all speakers or selected individuals. This contribution was funded by GSoC 2025.",
        links: [
          {
            label: 'Blog post',
            url: 'https://jitsi.org/blog/introducing-receiver-audio-subscriptions/',
          },
          {
            label: 'PRs',
            url: 'https://github.com/jitsi/jitsi-videobridge/pulls?q=is%3Apr+author%3Akota-yata',
          },
          {
            label: 'GSoC Profile',
            url: 'https://summerofcode.withgoogle.com/programs/2025/projects/aBy319rB',
          },
        ],
      },
      {
        title: 'Contribution in MoQ Community',
        image: 'assets/moqt.png',
        imageAlt: 'Diagram of connection flow in MoQ',
        desc: 'Media over QUIC (MoQ) is a media transport protocol that has been discussed at IETF moq WG since 2022. I implemented a TypeScript client of MoQ which I named moqtail, and first brought it to IETF120 for interop, where there were only 6 client implementations from companies like Google or Meta. The interop was a success and moqtail was also interopped at IETF122 and 123 with updated versions respectively. Later I wrote another MoQ client called Moqtopus and brought it to IETF 126 interop. I have also contributed to several MoQ-related softwares such as moq-wasm, imquic and MOQtail.',
        links: [
          {
            label: 'Blog post about early experiments with moqtail',
            url: 'https://blog.kota-yata.com/en/posts/moqt-experiment-en/',
          },
        ],
      },
    ],
  },
  personal: {
    title: 'Personal Projects',
    entries: [
      {
        title: 'Byrd: Memory-efficient MP3 Decoder in Go',
        desc: 'MP3 decoder in pure Go. Byrd reduces memory allocation by reusing buffers for decoding each frame as much as possible.',
        languages: 'Go',
        links: [{ label: 'Repository', url: 'https://github.com/kota-yata/byrd-mp3' }],
      },
      {
        title: 'Network Protocol Stack on os-in-1000',
        desc: 'Network protocol stack implementation that can handle ICMP and ARP messages. I wrote a 32-bit RISC-V OS first, reading operating-system-in-1000-lines, and then wrote the protocol stack on it.',
        languages: 'C',
        links: [{ label: 'Repository', url: 'https://github.com/kota-yata/small-nick-os' }],
      },
      {
        title: 'Kyache: RFC9111-compliant cache server',
        desc: 'Kyache is an HTTP shared cache server. It supports HTTP/2 and HTTP/3, and is compliant with most header attributes defined in RFC9111.',
        languages: 'Go',
        links: [{ label: 'Repository', url: 'https://github.com/kota-yata/kyache' }],
      },
    ],
  },
  work: {
    title: 'Internship Experiences',
    entries: [
      {
        title: 'Mirrativ Inc. (December 2025 - Present)',
        desc: "Evaluated mmap-based manual memory management against Golang's runtime allocations in HLS segment generation to reduce latency spikes. In a 10-minute benchmark with 30 concurrent streams, mmap reduced cumulative stop-the-world by approximately 90% and the maximum pause from 9.5 ms to 0.9 ms. Presented the findings at Go Conference 2026 and published a technical article on Mirrativ's engineering blog.",
        languages: 'Go',
        protocols: 'HLS, MPEG-TS and fMP4',
        links: [
          {
            label: 'Blog post',
            url: 'https://tech.mirrativ.stream/entry/2026/03/30/100000',
          },
          {
            label: 'Go Conference 2026 talk',
            url: 'https://www.youtube.com/watch?v=Grf7yARiWfw',
          },
        ],
      },
      {
        title: 'AbemaTV (February - April 2025)',
        desc: 'Implemented ad insertion for external live feeds, such as DAZN.',
        languages: 'Go, TypeScript and Rust',
        protocols: 'HLS, SCTE-35',
      },
      {
        title: 'RightTouch Inc. (April - November 2024)',
        desc: 'Implemented a proxy server for automated telephone response. Contributed to a SIP library in Go as part of the work.',
        languages: 'Go and TypeScript',
        protocols: 'SIP/SDP and RTP',
        links: [
          {
            label: 'sipgo PRs',
            url: 'https://github.com/emiago/sipgo/pulls?q=is%3Apr+author%3Akota-yata',
          },
        ],
      },
      {
        title: 'SORACOM (August - October 2024)',
        desc: 'Developed a Raspberry Pi-based network testbed using Linux tc to simulate bandwidth-constrained mobile networks. Compared Media over QUIC and WebRTC at four bandwidth limits ranging from 300 kbps to 2 Mbps, measuring latency, throughput, and packet loss.',
        languages: 'TypeScript',
        protocols: 'MoQ, WebRTC',
        links: [
          {
            label: 'Blog post',
            url: 'https://blog.soracom.com/ja-jp/2024/11/27/webrtc-and-media-over-quic-transport-moqt/',
          },
        ],
      },
      {
        title: 'PLAID Inc. (March - October 2023)',
        desc: 'Implemented real-time migration of logging data from MongoDB to BigQuery.',
        languages: 'Java',
      },
    ],
  },
  'fun-fact': {
    title: 'Some Braggings',
    entries: [
      {
        desc: 'I discovered a fossil back in high school that turned out to be a new species, and it now carries my name! - Ceratophyus Yatagaii.',
      },
    ],
  },
  'lang-toggle': '日本語',
  'blog-link-href': 'https://blog.kota-yata.com/en',
};
