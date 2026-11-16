window.i18n_ja = {
  name: '八谷航太（ヤタガイ コウタ）',
  intro: '慶應義塾大学環境情報学部3年．リアルタイム通信に関わるソフトウェアを書いています．',
  fieldLabels: {
    languages: '使用言語',
    protocols: 'プロトコル',
  },
  featured: {
    title: '主なプロジェクトとOSSへの貢献',
    entries: [
      {
        title: 'MoQを用いた点群ボリュメトリックビデオのライブ配信',
        image: 'assets/point-cloud-streaming.webp',
        imageAlt: '点群の野球場と予測視野を示す概念図．Moqtopusが配信を，PCSが描画を担う．',
        desc: '野球を主な対象として，視聴者が自由に視点を動かせるスポーツ観戦を目指し，点群ボリュメトリックビデオの低遅延配信システムを開発しています．シーンを空間的なセグメントに分割し，予測した視野に応じてMoQトラックを購読することで，必要な帯域を削減し，視点に合わせて品質と配信優先度を調整します．MoQのForwardパラメータを使って送信待ちのフレームを破棄せずに配信範囲を切り替え，Subscriber Priorityで近くのセグメントを優先します．また，MsQuic上に構築したC++製MoQクライアントライブラリMoqtopusと，約1,000万点のフレームを30 FPSでリアルタイム再生したUnreal Engine向けプラグインPCSも開発しています．',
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
            label: '発表資料',
            url: 'https://slide.kota-yata.com/moq-meetup-japan/',
          },
        ],
      },
      {
        title: 'Receiver Audio Subscription in Jitsi Meet',
        image: 'assets/audio-subscription.webp',
        imageAlt:
          '3つのクライアントがJitsi Videobridgeを通じて受信する音声ストリームを選択する仕組み．',
        desc: 'OSSビデオ会議ツールJitsiのメディアリレーサーバーであるjitsi-videobridgeに，会議参加者が受信する音声ストリームを選べる音声購読機能を実装しました。この貢献はGSoC 2025の支援を受けたものです。',
        links: [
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
        title: 'moqtail と MoQコミュニティへの貢献',
        desc: 'Media over QUIC (MoQ) は、2022年からIETFのmoq WGで議論されているメディア転送プロトコルです。私はmoqtailと名付けたTypeScript製のMoQクライアントを実装し、GoogleやMetaなどの企業実装を含めてもクライアント実装が4つしかなかったIETF120の相互接続試験に持ち込みました。この相互接続試験は成功し、moqtailは更新版とともにIETF122および123でも相互接続試験に参加しました。仕様ドラフトへの直接の貢献は小さなtypo修正だけでしたが、moq-wasmやmoq-obsなど複数のMoQ関連ソフトウェアにも貢献しています。',
        links: [
          { label: 'Repository', url: 'https://github.com/kota-yata/moqtail' },
          { label: 'Blog post', url: 'https://blog.kota-yata.com/posts/moqt-experiment/' },
          {
            label: 'moq-wasm PRs',
            url: 'https://github.com/nttcom/moq-wasm/pulls?q=is%3Apr+author%3Akota-yata',
          },
          {
            label: 'moq-obs PRs',
            url: 'https://github.com/DDRBoxman/moq-obs/pulls?q=is%3Apr+author%3Akota-yata',
          },
        ],
      },
    ],
  },
  personal: {
    title: '個人プロジェクト',
    entries: [
      {
        title: 'os-in-1000上のネットワークプロトコルスタック',
        desc: 'ICMPおよびARPメッセージを処理できるネットワークプロトコルスタックを実装しました。まず operating-system-in-1000-lines を読みながら32-bit RISC-V OSを書き、その上にプロトコルスタックを実装しました。',
        languages: 'C',
        links: [
          {
            label: 'Presentation',
            url: 'https://speakerdeck.com/kota_yata/2024nian-qiu-zhong-cun-yan-wipfa-biao-zi-liao',
          },
          { label: 'Repository', url: 'https://github.com/kota-yata/small-nick-os' },
        ],
      },
      {
        title: 'TCP Simultaneous Open',
        desc: 'TCP接続を素早く確立するTCP Simultaneous OpenのC実装です。',
        languages: 'C',
        links: [{ label: 'Repository', url: 'https://github.com/kota-yata/tcp-simultaneous-open' }],
      },
    ],
  },
  'fun-fact': {
    title: 'ちょっとした自慢',
    entries: [
      {
        desc: '高校時代に見つけた化石が新種と判明し、私の名前が付きました。Ceratophyus yatagaii です。',
      },
      {
        desc: 'ベンチプレス110kg、スクワット140kgです。デッドリフトは怖いのでやりません。',
      },
    ],
  },
  work: {
    title: '職務経験（インターンシップ）',
    entries: [
      {
        title: 'Mirrativ Inc.（2025年12月 - 現在）',
        desc: 'Goで構築されたMirrativのライブ配信基盤の開発に携わり，HLS配信をMPEG-TSからfMP4へ移行しました．また，GCに起因する遅延スパイクの軽減に向けて，HLSセグメント生成におけるmmapによる手動メモリ管理とGoランタイムによるメモリ確保を比較評価しました．30並列のライブ配信を10分間実行したベンチマークでは，mmapを用いることでSTWの合計時間を約90%削減し（29.2 msから2.87 ms），最大停止時間も9.5 msから0.9 msへ短縮しました．この結果をGo Conference 2026で発表し，Mirrativの技術ブログにも記事を執筆しました．',
        languages: 'Go',
        protocols: 'HLS、MPEG-TS、fMP4',
      },
      {
        title: 'AbemaTV（2025年2月 - 4月）',
        desc: 'DAZNなどの外部ライブフィード向けに広告挿入を実装しました。',
        languages: 'Go、TypeScript、Rust',
        protocols: 'HLS、SCTE-35',
      },
      {
        title: 'RightTouch Inc.（2024年4月 - 11月）',
        desc: '自動音声応答のためのプロキシサーバーを実装しました。業務の一環としてGo製SIPライブラリにも貢献しました。',
        languages: 'Go、Java、TypeScript',
        protocols: 'SIP/SDP、RTP',
        links: [
          {
            label: 'sipgo PRs',
            url: 'https://github.com/emiago/sipgo/pulls?q=is%3Apr+author%3Akota-yata',
          },
        ],
      },
      {
        title: 'SORACOM（2024年8月 - 10月）',
        desc: 'MoQクライアントを自作し，Raspberry PiとLinuxのtcを用いてモバイル通信の狭帯域環境を模擬する実験環境を構築しました．300 kbpsから2 Mbpsまでの4段階の帯域制限下で，Full HD・H.264・30 fpsの映像を用いてMedia over QUICとWebRTCの遅延・スループット・パケットロスを比較評価しました．',
        languages: 'TypeScript',
        protocols: 'MoQ、WebRTC',
      },
      {
        title: 'PLAID Inc.（2023年3月 - 10月）',
        desc: 'MongoDBからBigQueryへのログデータのリアルタイム移行を実装しました。',
        languages: 'Java',
      },
    ],
  },
  'lang-toggle': 'English',
  'blog-link-href': 'https://blog.kota-yata.com',
};
