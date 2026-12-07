// Hard cap on AMA supply.
const MAX_SUPPLY = 1000000000;

// A share under 1% keeps two decimals, so a small figure never reads as 0.0%.
const shareText = p => (p > 0 && p < 1 ? p.toFixed(2) : p.toFixed(1));

// Foundation wallets. Everything they hold, free or locked, is Treasury, except
// what sits in the ecosystem wallets below. None of it is in circulation.
// The two treasury wallets, then the foundation's validator wallets, which the
// December 2026 fork left unlocked.
const TREASURY_WALLETS = [
    '69TDon8KJp3vicNeFR3dg5x5sKY8PJFLmoizX3RN31YL4fwr266AVcXgwy1mjCLy6M',
    '6969GaCysicYUFd6JQhxG1QPwRvXdTGtWVCCAEgM6Kq1jcSMX7RySrSFU9WRHWbJyE',
    '6V11iT7c2i6YeUex33f7vMgXpV3M6BL1efzJw4vSWMncNhizGs4UFD2Ha9VMm9U3Je',
    '6V12HBHNyLYxEmEJ957mSGykcSM9V7LyxuGHBX3AWqKbRiB8nQrtQ6xfd9gVqfEZfr',
    '6V1393qnbTXAaMydPye4wNn6NuQNAM3162K4NUqBZF2syRkKZzvbKMriSU1tySM7hu',
    '6V14PkD1VJEQ2nKrRsfYsNH9CTDYc3etXKqSqdyTHFhzSiMJhyxv96o431FQyuD9i5',
    '6V15xBXbTkdmeAJDfPv7xZK8LW6jY1aYrxDhdqNmpwo5ufh5b24m3Gpo2pMTE71ZwJ',
    '6V16uXiQa1KmxeL6c3xV8d1GmYioKKr87PGZ9WBYXZZAuM1VrFoHWrxVygN8yqky3H',
    '6V17oSmqUPi5oafegU4MPrD4MfKbhxdZJxXE4GQB53zoVHRve6ow7tHkPY1mszhrf2',
    '6V18GwSbThregG3yRWbsx5QjVAxvX6jV6ZsP9inV1p1PdrVgSAFPLfhirh3JQaApgY',
    '6V19YbSbmf55WCxe8EXLR12DCXhzE6HSaGgrkhVdVzvUZTb29eYLe5HjSmkbzGhJhg',
    '6V1oW4VcAemJuQ9S3a45zjG3zozPS6WngB2CPsFFV2K68PKWtRHC3EmQwTBANN3GjM',
    '6V21hjnfcbBmdko8UVqAk2pf6fzaM19TZD8ttPRWush65Zm3ddJreognnUs87k7tLw',
    '6V22jLFBvj8wtd3hpiUe1oJTHpdNy7RVgedaKFdkV4yUeJBQFTpr5mEzHAD3sCMBQC',
    '6V23PEE6ChK3YrvG6VELSkcPpfG7YaHTbdNcM7aCTRv9eekpat83xmW7dsb94JB7uL',
    '6V24fYnwZ8ozxUBy6ux1UCdFjhvNJ5Fn767y6ewppVgNmK3nuuHEa2aVXU92vr5pR1',
    '6V25jGDwRQaBKnBvk67oCNiskZ4Q5K8BvxhFCZsWJgd1muNmSFcwj9rrZFr1MhcAgb',
    '6V26KGmxA9x4FXEewZTqjL8LmqFWKHx5VSr3kLgC6xtZUethvL4uRW6XRKHFf46hTP',
    '6V27wjKU8mCP5Kf2ztJcYTiwNonbtsEPnETNmYgUXR1cNNPAji3TrSY1xfCVzDVMAc',
    '6V282CBk3boyYZdtL2WLcXUHDBcAtijn7HuocwzhgQKeWeRjtL1U2Yb5bMZPX8WJcq',
    '6V29bv3mLjwt7e2uh6uZU3y2H82QLXPauifWM8HkbmJkinedyHdom5qpb3a94qDsyn',
    '6V2oodcRqCcTxZzJ4qfNB3JRzq2xzPv2y8oQPzPcR7uTLDmEqKBiii4bpBShQ7LKxP',
    '6V31AGF7hnXRrxwqjuYTFt8sTU16WTSHMT8JVbF2ffPNhpjgH6EXZ35GnJeUe3bJGL',
    '6V32JNRY8byMP2wfMGYrZRD7hrvVHKvu5JXLnaafYp8PFiCWbUtrECdYGrALPtdKMP',
    '6V33mHmpJr1pKDaMbxovHxUdQpJV9TFeqXBcy4yKpZYWe8LZQwqHpVkc1ZRXiFiQQ5',
    '6V345vMryLBt31kvTPxSKPwDTegCU3fWe6PQjKqopmoDcb76cMLY7kw8kar8fcs4se',
    '6V35V4GU17aGqdb5gDrzK1ZRqiQ9BEPH4TMRS84oQk8ENN65rf6M7NZkxmmCNruVPN',
    '6V36NYNEZUPc4UXjRTt5D4M3KEX9HrJwy9YQY55KrfPV9NQAD2RvSwxuUjftioFPzQ',
    '6V376nQ8VszZKqrvqYokv6zHDwf9ANwtgN4mPx9F1PuaSezvpEWtav1FNHZGTW8Cz3',
    '6V38WmeNebARwKxTEYYoJu7E5KGTwfRktoAU43X6ksDUftUfV2a6tn1PBnaBKQUqRf',
    '6V39emgWtAoMQC7fM5rNuBVuJy8S4pDyJFMoC8ymX9VaSt7FFP4zQqmTbuPnDX6hmP',
    '6V3o6zFHP7uiSNG1cPGt26XbZZnxEcxpJDvByeTHKcSdHLTYGt3SJhaWtAsBXQ1RC5',
    '6V41R4owV5EkfgQhP5tfeioJTctfGbxKBmmA69G3Kew3Wb7tKREwK8qYLQ6S7N2LH2',
    '6V42x1NRfzMxhjjrfqp73SHYAurDVLcW9WBLfoFbf5sj7FzaS59WRcPNt2jvmdF85E',
    '6V43VCqoBximd9or4CvuzhT1gxm52i6fdLG4W7z3ceVYecoirtzGSozX2B6xmiDwFj',
    '6V44oh2coxjmWTwY6h9jgu5iYJikkaeEADBCQ5SBwv95dfSPJBLB6LbtT9LPBP7ejN',
    '6V45abkL6vCzqB65hPLuzUnFso2XZG2MXwmTYe8z6HpM51uKcURqYq6sjeMZGc5rEb',
    '6V46zv8T4f3dJn8bQ5GXTQUycpfrKNt1q1QToYREN9ioVwnZYGvTG22UG1PjZK3Ev8',
    '6V47Lzj9JLZuUxEU8MXj2nxgyEtKjuPj41t9EYpCiyUK5g3gn6DChzbv5o7Fcz7oJu',
    '6V48jRAbHXGvbNAKfVTtgkQnqe8vd7MdPcTBNkEpMZXTZ9fPVof5TtZQBn3MVJt5jF',
    '6V49vZj5fi5PrxYUsQeiEuz1vPw4UpZeBNWLVNtDb8DACKaMuuHFRBcJy4FzMzt5V3',
    '6V4ohJrU4DEwGv3DwqDw75qPSGhjfi1NaDUMCvpheY4MHmv7QqMyGw2TVv935fEfht',
    '6V51sn1GX9B7kegcev4ccuAhTuGET4TmrYPaxexBrqz84CyAwg3GXAmAg7PRDTid4Q',
    '6V52emh6bJhX4RrLMKvnAVgbx3M9RcR1Uo5uoi1Fm6ZySg1aNEiDvV4nTWAuG9yBnB',
    '6V53nStvti5DGeVDJg2UUzFWmaGwTvquoL8gieJqKHr4TtgCYHdmnJ9UWTyYPfQqkT',
    '6V54Qb6eL8nSZd8MCtQ13U2GPyZYkQqWf9dHh8hYcLnnfhJpfqJb33eHUoxkBf1vsj',
    '6V55H2E3ygR5qTkvDLQnYwUce431fs8o8NMBALucin3AL9fNi3hUYtbL5SCRxL95D2',
    '6V56XWUhcgW6ai69Tt2AjXZrCauzUSPkGq88imMvQ5rkB1Nwvb2dSr559Ao51teqWR',
    '6V57vGACKHsyYwFf5yEwqzhanoCigFt6pVB8TX71ZyZ3dUFBDmo2u8wgCWJHgzJXtg',
    '6V58992XWnDYfXGrRvCPc3AWxRjVB6XhzVsdb7nYAdvLFSsuYzRFwLZfVrD5vLb3SF',
    '6V593D9NuimzfqQe9Pxf1T4RPjBKqXiuVqKDUV59CQMfufyjsZT5ccP5E5UxPBMNy5',
    '6V5o3sAkX753Q9YERUNESxG5vVfSZmLdM5HoYYstgpF8gX9UaR1DPiUTEioDHo9jcY',
    '6V61uGFs3m994gfbydJXo66qwTr782YiQxL5HA9qE4ZTQfF82Pa2zSacd1wWtHxsb6',
    '6V62m4sa5LVBwzSmvQ99yiZRE6USre5ww7uTpSzNKDWNHhCi6qB4q8MkmxAKyzKmdp',
    '6V63TkA1zxMC122QgqizLDuE9wdW5rzFwSWzRADowgjPtcjCzGhuDcxDayXULADg9t',
    '6V6487pb6m5X5DYG1issU5rprHcoVuMwCchreJ5VqCe6QGGQHofFCee6Ae83uSqqhs',
    '6V65RDdHU8T7TbFxGh42sp2hmXrfmRRFbuTjmJv4yysikdNhtdSC2yMxr7L95gDCKn',
    '6V668VVot57QvwjY2s1w8RbgeYE2ftBCxUt1uNp5mfJgXPiUoepteUguXUSYpf3a7E',
    '6V6oEREiMgKehVvCL4x7RoJAXG3SJPQNYa3Pu5HrS3TR6iiYcNH6PLTPMSFUA2jbJL',
    '6Vo16WB2KRXkq1gA8TNwKHsQpCRNoMG8TsX1pk39zxmFMnXBXKAoYaKoUuAihZb8oy',
    '6Vo2A4nAwftQwxSQSfPjqydAxVpPAv7jH5LUjDq6ebddhE4DWKhV7g3K2MqmrVsUSX',
    '6Vo3vC9dWPQQPKz6MGLHnps47hQQMd3SnDkXZH7MPsUFyTp3c4nQx8HfDd5FthZmr6',
    '6Vo4ZZaHZD5FmLHXEbvB9HyEcp9ykmrrYhdpZaXQoZSbZvmM6QYd3eVT9zmWZzT5eG',
    '6Vo5c1TfWxrig4VZ9qnyL2mARHj94hNK4oGUe7t5jo3X9hJ8jGughg75MmxgysxABc',
    '6Vo6Pvgvt9sSkuXTamuE74WLACFLvuyKthEw1pZNydE8UzL7L4ZE3oAzBXU7bgdRBs',
    '6Vo7wTBADd3iiStGcZQioVq9nsXRThm5P7zSWknYHBd1a5TqDXhUGHdAGeW9tZZkx1',
    '6Vo8hPXyrEkX1yhyf6HgBznm3VXbkQzawESZUY8rdBypYMwsxrqc3DyxiwzQehktJH',
    '6Vo9vJUStihqfpyjjGmR9beTfw6dtJ5uFvShHAVZjAC7oyXLqcoiJBZGKHC7EtoEqf',
    '6VoorVmD8FaLN645nsLmM2XGQtExGm2172QYAoofDDYyyBS6JxSG3y7UPP4kg9ktfs',
    '5hkm2jtBWtaSsiBWxx5AJnQg3bN4TqfdxBytKSK3EW1Wh8ECDHrpvaqPriaVHem2ig',
    '5ithX2bx9psU7e1VF25UMAQmZQgEFgcifMHJXWafvYoqhPvntyymfus2KF2j6GVssa',
    '5jpHMyaYvXcc7qQr3GXFU9FFCqKVwBQS4eCvzKXJxacVynnNbjM1NvLoJ383UdEXZf',
    '5pSnYwq7CVZHZdbzzhMF8UH8U95zX1Es52EV4eHq1JdgTN1KaYJyy4jtRpCrnqcQbQ',
    '5qSwwgKnuCMEy73WxoNXK8MEtbjohvrKuPqg7TpHgU49HnVgJfVReHoWnvnLidcxvh',
    '5uMuTsi3u6Goa8iuRwP91Df1dExK8QQU9jrnmfZCcXbwc19ofKbXGP1P1iKsSZCKi6',
    '5wzckuoWsXJhwRbDk9iR5fHHgi4WeEn9nnzDjMNw9Ug4u2UW6kfc4HGPxAexpna4rD',
    '68f68Rmy5WMioJXHqCMFfk3xkryuBcVx9qG9Ex3woyHeY35JWoy3yWbv5XdkaXthDV',
    '6HuAuvztaD5JkmqEDLWZH7MTLQ7XLYG5zpwDhkTnBEVvUKBRWmwM81BUQQWsfMUcE5',
    '6JB4XW2QgE5P1MBtXL8fFqcTwKV6c75qdim6or2uijxy8PVUEnpQqyAKBHcQBXeqyW',
    '6PK9jkKfZBZRBkuwvYA6CF7wWD4zTreFgYHwbSgycRvP53NHm2qs2E72zx3RTCL2XN',
    '6QGTxozeF6wTft5rQzq4h8RAxPQV6zWhLip5GRCLz1GVp2H95nV7nLVbtfTQFhezFU',
    '6S5nbK9MEEwVfD2872QKsWxp5Sp5zsRqy74apjLUNsNcrMoP1r5JrHyfGx83CAgd3H',
    '6Z8X3KoTvA143UzMPS5WL3vR818oUAfhjtfx9wUPXJHP8VHeP9sr7xFDHBKx7KjaVU',
    '6ZzPZkdV3poUVD91NcjsL222ta3UBxv6MKSqn1nrmnHu9hvjtpg28aRV1ZNvJjkfHZ',
    '6aiqxLtXMcdHxC62Y1N3SGgwHkr7me8UR2Vd6KJ2HfbYfsRShcePnzK5c8dTHXtrvT',
    '6cSz65sfhBU13XLXyJxkkBcDspSUMomRB2qE8Ay7cbetpBubKKEn3eaq2V7YuppYKf',
    '6sTJWi4nmckUsPxxsQpuC1eeq4WArFvTrxgnJ1gwZcFmBU3hmY8qBG2rpJp9RXaEep',
    '6sTLjPC3K9jNLhTRAkz3nnbnZ9WwHmsyFYQYKp2QVux1NE67gP1rHQjkbNyuNsDRbJ',
    '6uSyJ5gebrNrW252CCW1GgKQAtweN94hRMbLNDhCjNhovLiNo5asP89jTWrusre3Jn',
    '6uXv2CPkPdNwKtykK5ScdhKstCKyzz5TSaAy3a1TpXVDcurtaMXrKdr14ZnYSA418A',
    '6w9J9oU1noW1fsPDGDVeQiuaPrPvobVyDyaXsUFSUM1hkYNefhqBrFkCeh6BbWY4xe',
    '71JtSiFVnrxxTKT1TdJZXCkWPi477QTtuZqTDZj2U11tvMQMvQKHYVLTTeF1XYq4rN',
    '74YiswNx2i8Zs7JpCvpdBXPKwuoCGsARuBM4okViJwMuXSAFEKW5okzvcJptaLZi8Y',
    '74z6YVLwuUJkpU5yVAEbTLJ6pes6r747qmoiM6pWeU2gajoVNiaPhxAp3Y6GrcYRjK',
    '775RG8FzrzKjoVHZBx5fSPt2hATP8G8sV1GRAS84doKXTN1gvhFbJQmUH2mAzRJxpR',
    '788ETgXWzXMkfhW4BgBMuDAcDbHkyxHfqtw5yk2kMVM6wR5GtNfCoH83vnJnCKwAGq',
    '79LpeR6P6gs8Tw1qrKBGiUAe2PzvRUq2zce8rARcf8Y2XySjm9iN9Ar4odc4iybhmo',
    '7BZuYQjpoLhiJLqthF1d4QSHo9hdnGqHtZuKUokdVRS6qG773QZucX6RffWYN9SnDD',
    '7CneXt3ND7Gc9U55FWaM1xNweHxWbvbJdTboUxDgX5k9QfcCV6Bgo9Y6QAKAS6NpH2',
    '7CwYVmQZgKWxRiwyzVusssGF14PR1XejPqshCzJDBuntLePb2mRSd8gbrvSjUyvaFK',
    '7EgUBdxJBc3ZfJiymDhCbj3GbVV8yQZhVpKmfpvWk8ZQzaNU1kJPzzSWnCJwFLrWDC',
    '7HdmhUvYYCsADbbDmx2CRx9xwJsBT3JmMhsgBFJn7Y266pPkWHREM2uCMudA3EQrSL',
    '7JbRUnBAq4hejzuKyHHzpw13213Lk2qDndFAGnoyCv5Yayb9EEj1RdtY6NAnG11FJA',
    '7Jstnbi4xDDfZ5Sw5VHAbyL2Uqt7czvyTri4ue7NHQDertk6xafDT3XgXzLddX2nSy',
    '7MQGZN9gPaDMarJjyzVrH93cNXE1QW9RXWwJGNLCsUXRgmnXiMtMo2mh95vimhBRbj',
    '7MwajrxdL1U341HqWmQFEtusBUgCZH6ZguAbCgbxxFMEW1y29VkjELQGYZzksn1MUk',
    '7PcJHpXxdedkVzwarEnCrA9xJ2hkjAnWPBXfyeVFfvbSuNB14d94TfuWMqmo51HBKr',
    '7V3gM8xzDJ9uVWsasggG6ydG4PcXGMCFVkxhvzrqgUxDuc69SzQJXvrxwxV3UmhbCT',
    '7ViFutpBzJMHWVzAiSLgRojE4evYDHBGXXf8peibvkTE7vQ56nsWQu1EqfSSjqNLaE',
    '7WnSynBtkysxNV6dvr1Bc2AZgFqATxJvzACBDYY2sqfMtJYFkYSrQyUmRcyif4bJHz',
    '7dB1BirBBRkX1YpFTP8NJimbXYAS9Rk5hgZaaPfo183Lu4y1hiYzmnssuVS58x2bPH',
    '7gYnih9swvutLLJ1A5y6Rfki4z9NhCyuYsgG7HoQmQWArsf8aRUVPXp7nfNpkAX4Zz',
    '7mGyA1nrPbXqKRc8xN5m6k3Lu1NcGmmznm8BtCCUYj4wVRgGMkY5LNBApWczJa9yVi',
];

// Ecosystem allocation wallets. Until one is set, Ecosystem shows "Coming" and
// its AMA is counted in Treasury.
const ECOSYSTEM_WALLETS = [];

// Configuration de l'API
// Réseau choisi selon le domaine (testnet-* => testnet) ; ?network=mainnet|testnet force le choix
const NETWORKS = {
    mainnet: { api: 'https://mainnet-rpc.ama.one', ws: 'wss://mainnet-rpc.ama.one/ws/rpc' },
    testnet: { api: 'https://testnet-rpc.ama.one', ws: 'wss://testnet-rpc.ama.one/ws/rpc' },
};
const NETWORK = (() => {
    const query = new URLSearchParams(window.location.search);
    if (query.has('testnet')) return 'testnet';
    const param = query.get('network');
    if (param === 'testnet' || param === 'mainnet') return param;
    return window.location.hostname.startsWith('testnet') ? 'testnet' : 'mainnet';
})();
const API_BASE = NETWORKS[NETWORK].api;
const WS_URL = NETWORKS[NETWORK].ws;

// Titre de la page selon le réseau
if (NETWORK === 'testnet') {
    document.title = 'Amadeus Testnet Blockchain Explorer';
    document.addEventListener('DOMContentLoaded', () => {
        const pill = document.getElementById('networkName');
        if (pill) pill.textContent = 'Testnet';
    });
}

// Auto-update system - checks for new version every 3 minutes
(function() {
    const CHECK_INTERVAL = 3 * 60 * 1000; // 3 minutes
    let currentVersion = localStorage.getItem('app_version');

    async function checkVersion() {
        try {
            const response = await fetch('/version.json?t=' + Date.now());
            const data = await response.json();
            const el = document.getElementById('app-version');
            if (el) el.textContent = data.version;
            const newVersion = data.timestamp.toString();

            if (!currentVersion) {
                // First load, save current version
                localStorage.setItem('app_version', newVersion);
                currentVersion = newVersion;
            } else if (currentVersion !== newVersion) {
                // Version changed, force reload
                console.log('New version detected, reloading...');
                localStorage.setItem('app_version', newVersion);
                window.location.reload(true);
            }
        } catch (error) {
            console.error('Version check failed:', error);
        }
    }

    // Check on load
    checkVersion();

    // Check every 3 minutes
    setInterval(checkVersion, CHECK_INTERVAL);
})();

// État global de l'application
const AppState = {
    currentPage: 'home',
    stats: null,
    latestBlocks: [],
    latestTransactions: [],
    currentAddress: null,
    currentAddressData: {
        balances: [],
        transactions: [],
        cursor: null
    },
    websocket: null,
    wsConnected: false,
    validatorsInterval: null,
    lastHeight: null,  // Pour détecter les changements de hauteur
    accountTracking: {
        enabled: false,
        address: null,
        transactions: []
    }
};

// Gestionnaire WebSocket
const WebSocketManager = {
    ws: null,
    reconnectTimeout: null,
    rejoined: false,
    startTime: null,
    renderBlocksTimeout: null,

    init() {
        this.connect();
    },

    connect() {
        this.startTime = Date.now();
        this.rejoined = false;

        try {
            this.ws = new WebSocket(WS_URL);
            AppState.websocket = this.ws;

            this.ws.addEventListener('open', (event) => {
                console.log('WebSocket connected');
                AppState.wsConnected = true;
                this.updateConnectionStatus(true);
            });

            this.ws.addEventListener('close', (event) => {
                console.log('WebSocket closed, reconnecting:', event.code, event.reason);
                AppState.wsConnected = false;
                this.updateConnectionStatus(false);
                this.reconnect();
            });

            this.ws.addEventListener('error', (event) => {
                console.log('WebSocket error:', event);
                this.reconnect();
            });

            this.ws.addEventListener('message', (event) => {
                try {
                    const data = JSON.parse(event.data);
                    this.handleMessage(data);
                } catch (error) {
                    console.error('Error parsing WebSocket message:', error);
                }
            });

        } catch (error) {
            console.error('Error creating WebSocket:', error);
            this.reconnect();
        }
    },

    async reconnect() {
        if (this.rejoined) return;

        this.rejoined = true;
        AppState.websocket = null;
        AppState.wsConnected = false;

        // Don't try to reconnect too rapidly
        const timeSinceLastJoin = Date.now() - this.startTime;
        if (timeSinceLastJoin < 10000) {
            // Less than 10 seconds elapsed since last join. Pause a bit.
            await new Promise(resolve => setTimeout(resolve, 10000 - timeSinceLastJoin));
        }

        // Reconnect
        this.connect();
    },

    handleMessage(data) {
        console.log('WebSocket message:', data);

        switch (data.op) {
            case 'event_stats':
                this.handleStatsUpdate(data.stats);
                break;
            case 'event_entry':
                this.handleNewEntry(data.entry);
                break;
            case 'event_txs':
                this.handleNewTransactions(data.txs);
                break;
            case 'event_account_tx':
                this.handleAccountTransaction(data);
                break;
            default:
                console.log('Unknown WebSocket op:', data.op);
        }
    },

    handleAccountTransaction(data) {
        // Handle real-time account tracking transactions
        if (AppState.accountTracking.enabled && data.tx) {
            console.log('Account transaction received:', data.tx);
            AccountTracker.addRealtimeTransaction(data.tx);
        }
    },

    subscribeToAccount(address) {
        if (!this.ws || !AppState.wsConnected) {
            console.error('WebSocket not connected');
            return false;
        }

        try {
            const message = {
                op: 'subscribe_account',
                account: address
            };
            this.ws.send(JSON.stringify(message));
            console.log('Subscribed to account:', address);
            return true;
        } catch (error) {
            console.error('Error subscribing to account:', error);
            return false;
        }
    },

    unsubscribeFromAccount(address) {
        if (!this.ws || !AppState.wsConnected) {
            console.error('WebSocket not connected');
            return false;
        }

        try {
            const message = {
                op: 'unsubscribe_account',
                account: address
            };
            this.ws.send(JSON.stringify(message));
            console.log('Unsubscribed from account:', address);
            return true;
        } catch (error) {
            console.error('Error unsubscribing from account:', error);
            return false;
        }
    },

    handleStatsUpdate(stats) {
        // Mettre à jour les stats en temps réel
        console.log('handleStatsUpdate called, currentPage:', AppState.currentPage);
        if (AppState.currentPage === 'home') {
            console.log('Updating stats display');
            const previousHeight = AppState.lastHeight;
            const newHeight = stats.height;

            AppState.stats = stats;
            AppState.lastHeight = newHeight;
            PageManager.updateStats(stats);

            // Recharger les blocs seulement si la hauteur a changé
            if (previousHeight !== null && newHeight > previousHeight) {
                console.log(`Height changed from ${previousHeight} to ${newHeight}, reloading blocks`);
                PageManager.loadLatestBlocks();
            }
        }
    },

    handleNewEntry(entry) {
        // Ajouter le nouveau bloc en tête de liste
        console.log('handleNewEntry called, currentPage:', AppState.currentPage);
        if (AppState.currentPage === 'home') {
            console.log('Adding new entry to blocks');

            // Vérifier si le bloc n'existe pas déjà (éviter les doublons)
            const existingBlock = AppState.latestBlocks.find(b => b.hash === entry.hash);
            if (!existingBlock) {
                AppState.latestBlocks.push(entry);
            }

            // Debounce render to avoid flickering when multiple blocks arrive quickly
            clearTimeout(this.renderBlocksTimeout);
            this.renderBlocksTimeout = setTimeout(() => {
                // Sort by height descending and keep only top 10
                AppState.latestBlocks.sort((a, b) => b.header.height - a.header.height);
                AppState.latestBlocks = AppState.latestBlocks.slice(0, 10);
                PageManager.renderLatestBlocks(AppState.latestBlocks);
            }, 200); // Wait 200ms for multiple blocks to arrive
        }
    },

    handleNewTransactions(txs) {
        // Ajouter les nouvelles transactions
        if (AppState.currentPage === 'home' && txs.length > 0) {
            // Debug pour la transaction spécifique
            txs.forEach(tx => {
                if (tx.hash === '5RXuvMka6rZiQTsJHkWbRSTcsj7aww8jZUWrcEarQq6F') {
                    console.log('🔵 WS - Transaction reçue:', tx.hash);
                    console.log('🔵 WS - tx.metadata:', tx.metadata);
                    console.log('🔵 WS - tx.metadata.status:', tx.metadata?.status);
                }
            });
            // Ajouter toutes les nouvelles transactions (pas de filtre)
            AppState.latestTransactions = [...txs, ...AppState.latestTransactions].slice(0, 10);
            // Recharger les détails complets pour les nouvelles transactions
            this.loadTransactionDetails(txs);
        }
    },

    async loadTransactionDetails(txs) {
        const detailPromises = txs.map(tx =>
            API.getTransaction(tx.hash).catch(() => tx)
        );
        const txsWithDetails = await Promise.all(detailPromises);

        // Mettre à jour la liste avec les détails
        AppState.latestTransactions = [
            ...txsWithDetails,
            ...AppState.latestTransactions.filter(t => !txs.find(newTx => newTx.hash === t.hash))
        ].slice(0, 10);

        PageManager.renderLatestTransactions(AppState.latestTransactions);
    },

    updateConnectionStatus(connected) {
        // Afficher un indicateur de connexion (optionnel)
        const indicator = document.getElementById('wsIndicator');
        if (indicator) {
            indicator.style.backgroundColor = connected ? '#32cd32' : '#ff6347';
            indicator.title = connected ? 'WebSocket connected' : 'WebSocket disconnected';
        }
    },

    disconnect() {
        if (this.ws) {
            this.ws.close();
        }
        if (this.reconnectTimeout) {
            clearTimeout(this.reconnectTimeout);
        }
    }
};

// Utilitaires
const Utils = {
    // Formatter les nombres
    formatNumber(num) {
        if (num >= 1e9) return Math.floor(num / 1e9) + 'B';
        if (num >= 1e6) return Math.floor(num / 1e6) + 'M';
        if (num >= 1e3) return Math.floor(num / 1e3) + 'K';
        return num.toString();
    },

    // Formatter les hash (tronquer)
    formatHash(hash, length = 8) {
        if (!hash) return '-';
        if (hash.length <= length * 2) return hash;
        return hash.substring(0, length) + '...' + hash.substring(hash.length - length);
    },

    // Get transaction status from result (supports both old and new format)
    getTransactionStatus(txResult) {
        if (!txResult) {
            return {
                isSuccess: false,
                statusMessage: 'unknown',
                statusColor: '#a1a1aa'
            };
        }

        // New format: uses 'success' boolean and 'result' for message
        if (txResult.success !== undefined) {
            return {
                isSuccess: txResult.success,
                statusMessage: txResult.result || (txResult.success ? 'ok' : 'error'),
                statusColor: txResult.success ? '#32cd32' : '#ff6347'
            };
        }

        // Old format: uses 'error' field with 'ok' or ':ok' for success
        if (txResult.error) {
            const isSuccess = txResult.error === 'ok' || txResult.error === ':ok';
            return {
                isSuccess: isSuccess,
                statusMessage: txResult.error,
                statusColor: isSuccess ? '#32cd32' : '#ff6347'
            };
        }

        return {
            isSuccess: false,
            statusMessage: 'unknown',
            statusColor: '#a1a1aa'
        };
    },

    // Copier dans le presse-papier
    async copyToClipboard(text) {
        try {
            // Méthode moderne (HTTPS uniquement)
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                this.showToast('Copied to clipboard!');
            } else {
                // Fallback pour HTTP
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                this.showToast('Copied to clipboard!');
            }
        } catch (err) {
            console.error('Copy error:', err);
            this.showToast('Failed to copy', 'error');
        }
    },

    // Afficher une notification toast
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#c4f82a' : '#ff4444'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
};

// Décodage vecpak : format de sérialisation des arguments de contrats Amadeus.
// Un argument encodé est une chaîne base58 contenant un terme vecpak :
// 0x00 null, 0x01 true, 0x02 false, 0x03 int (varint signé), 0x05 bytes,
// 0x06 liste, 0x07 map (clés = bytes utf8).
// Un enregistrement bic:epoch:validators:height:* est soit une liste de pk (ancien format), soit
// {validators, mask_active} : un slash ne réécrit que le masque (bit à 1 = actif, MSB en premier).
// Renvoie les pk base58 des validateurs actifs.
function setActive(rec) {
    const list = Array.isArray(rec) ? rec : ((rec && rec.validators) || []);
    const mask = !Array.isArray(rec) && rec && rec.mask_active;
    const active = mask ? list.filter((_, i) => (mask[i >> 3] >> (7 - (i & 7))) & 1) : list;
    return active.map(pk => Vecpak.base58Encode(pk));
}

const Vecpak = {
    B58: '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz',

    base58Decode(str) {
        let n = 0n;
        for (const c of str) {
            const i = this.B58.indexOf(c);
            if (i === -1) return null;
            n = n * 58n + BigInt(i);
        }
        const bytes = [];
        while (n > 0n) { bytes.unshift(Number(n & 0xffn)); n >>= 8n; }
        let pad = 0;
        for (const c of str) { if (c === '1') pad++; else break; }
        return new Uint8Array([...new Array(pad).fill(0), ...bytes]);
    },

    base58Encode(bytes) {
        let n = 0n;
        for (const b of bytes) n = (n << 8n) | BigInt(b);
        let out = '';
        while (n > 0n) { out = this.B58[Number(n % 58n)] + out; n /= 58n; }
        let pad = 0;
        for (const b of bytes) { if (b === 0) pad++; else break; }
        return '1'.repeat(pad) + out;
    },

    decodeVarint(data, ref) {
        if (ref.o >= data.length) throw new Error('EOF varint');
        const header = data[ref.o++];
        if (header === 0) return 0n;
        const sign = header >> 7;
        const len = header & 0x7f;
        if (ref.o + len > data.length) throw new Error('EOF varint bytes');
        let mag = 0n;
        for (let i = 0; i < len; i++) mag = (mag << 8n) | BigInt(data[ref.o++]);
        return sign ? -mag : mag;
    },

    decodeTerm(data, ref) {
        if (ref.o >= data.length) throw new Error('EOF term');
        const t = data[ref.o++];
        switch (t) {
            case 0x00: return null;
            case 0x01: return true;
            case 0x02: return false;
            case 0x03: return this.decodeVarint(data, ref);
            case 0x05: {
                const len = Number(this.decodeVarint(data, ref));
                if (ref.o + len > data.length) throw new Error('EOF bytes');
                const b = data.slice(ref.o, ref.o + len);
                ref.o += len;
                return b;
            }
            case 0x06: {
                const n = Number(this.decodeVarint(data, ref));
                const out = [];
                for (let i = 0; i < n; i++) out.push(this.decodeTerm(data, ref));
                return out;
            }
            case 0x07: {
                const n = Number(this.decodeVarint(data, ref));
                const out = {};
                for (let i = 0; i < n; i++) {
                    const k = this.decodeTerm(data, ref);
                    const v = this.decodeTerm(data, ref);
                    out[k instanceof Uint8Array ? new TextDecoder().decode(k) : String(k)] = v;
                }
                return out;
            }
            default: throw new Error('Unknown vecpak type ' + t);
        }
    },

    // Tente de décoder un argument (chaîne base58 -> terme vecpak).
    // On ne garde que les structures (map/liste) entièrement consommées pour
    // éviter les faux positifs sur les adresses et chaînes ordinaires.
    tryParseArg(str) {
        if (typeof str !== 'string' || str.length < 4) return null;
        const bytes = this.base58Decode(str);
        if (!bytes || bytes.length === 0 || (bytes[0] !== 0x06 && bytes[0] !== 0x07)) return null;
        try {
            const ref = { o: 0 };
            const val = this.decodeTerm(bytes, ref);
            if (ref.o !== bytes.length) return null;
            return val;
        } catch (e) {
            return null;
        }
    },

    readBytesTerm(data, ref) {
        if (data[ref.o++] !== 0x05) throw new Error('Expected bytes term');
        const len = Number(this.decodeVarint(data, ref));
        if (ref.o + len > data.length) throw new Error('EOF bytes term');
        const b = data.slice(ref.o, ref.o + len);
        ref.o += len;
        return b;
    },

    // Réponse de /api/contract/get_prefix : map {clé binaire -> blob vecpak},
    // encodée en liste vide quand il n'y a aucune entrée. Les clés contiennent
    // des octets bruts (pk 48o) donc on ne les convertit pas en chaînes.
    decodePrefixListing(data) {
        if (data.length === 0) return [];
        const ref = { o: 0 };
        const t = data[ref.o++];
        if (t === 0x06) {
            const n = Number(this.decodeVarint(data, ref));
            if (n === 0) return [];
            throw new Error('Unexpected non-empty list in prefix listing');
        }
        if (t !== 0x07) throw new Error('Unexpected prefix listing type ' + t);
        const n = Number(this.decodeVarint(data, ref));
        // Nouveau format paginé : {rows: {clé -> blob}, cursor: nil | <clé suivante>}
        if (data[ref.o] === 0x05 && n <= 2) {
            const save = ref.o;
            const td = new TextDecoder();
            const fields = {};
            try {
                for (let i = 0; i < n; i++) {
                    const k = td.decode(this.readBytesTerm(data, ref));
                    const start = ref.o;
                    this.decodeTerm(data, ref);
                    fields[k] = data.subarray(start, ref.o);
                }
            } catch (e) { /* pas le format paginé */ }
            if (fields.rows && ref.o === data.length) {
                if (fields.cursor && fields.cursor[0] !== 0x00) {
                    console.warn('get_prefix: résultat paginé, entrées suivantes ignorées');
                }
                return this.decodePrefixListing(fields.rows);
            }
            ref.o = save;
        }
        const out = [];
        for (let i = 0; i < n; i++) {
            const key = this.readBytesTerm(data, ref);
            const value = this.readBytesTerm(data, ref);
            out.push({ key, value });
        }
        return out;
    },

    // Cherche un champ "amount" entier dans les arguments parsés
    findAmount(parsedArgs) {
        for (const p of parsedArgs) {
            if (p && typeof p === 'object' && !(p instanceof Uint8Array) && !Array.isArray(p) && typeof p.amount === 'bigint') {
                return p.amount;
            }
        }
        return null;
    },

    formatAma(baseUnits) {
        const neg = baseUnits < 0n;
        const abs = neg ? -baseUnits : baseUnits;
        const whole = abs / 1000000000n;
        const frac = abs % 1000000000n;
        let out = whole.toLocaleString('en-US');
        if (frac > 0n) out += '.' + frac.toString().padStart(9, '0').replace(/0+$/, '');
        return (neg ? '-' : '') + out;
    },

    escapeHtml(str) {
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    },

    isPrintable(bytes) {
        if (bytes.length === 0 || bytes.length > 64) return false;
        for (const b of bytes) {
            if (b < 0x20 || b > 0x7e) return false;
        }
        return true;
    },

    // Rendu HTML récursif d'une valeur décodée, dans le style de l'explorateur
    renderValue(val, key = null) {
        if (val === null) return '<span class="vp-null">null</span>';
        if (val === true || val === false) return `<span class="vp-bool">${val}</span>`;
        if (typeof val === 'bigint') {
            let html = `<span class="vp-int">${val.toLocaleString('en-US')}</span>`;
            if (key === 'amount') {
                html += ` <span class="vp-ama">= ${this.formatAma(val)} AMA</span>`;
            }
            return html;
        }
        if (val instanceof Uint8Array) {
            if (this.isPrintable(val)) {
                return `<span class="vp-str">"${this.escapeHtml(new TextDecoder().decode(val))}"</span>`;
            }
            const b58 = this.base58Encode(val);
            if (val.length === 48) {
                return `<span class="vp-addr" onclick="BlockExplorer.viewAddress('${b58}')" title="View address">${b58}</span>`;
            }
            return `<span class="vp-bytes" title="${val.length} bytes">${b58}</span>`;
        }
        if (Array.isArray(val)) {
            if (val.length === 0) return '<span class="vp-null">[]</span>';
            return `<div class="vp-struct">${val.map((v, i) =>
                `<div class="vp-row"><span class="vp-key">[${i}]</span><div class="vp-val">${this.renderValue(v)}</div></div>`
            ).join('')}</div>`;
        }
        // map
        const entries = Object.entries(val);
        if (entries.length === 0) return '<span class="vp-null">{}</span>';
        return `<div class="vp-struct">${entries.map(([k, v]) =>
            `<div class="vp-row"><span class="vp-key">${this.escapeHtml(k)}</span><div class="vp-val">${this.renderValue(v, k)}</div></div>`
        ).join('')}</div>`;
    }
};

// Account Tracker - Real-time transaction monitoring
const AccountTracker = {
    init() {
        // Initialize tracking controls on address page
        const toggleBtn = document.getElementById('toggleTrackingBtn');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleTracking());
        }
    },

    toggleTracking() {
        if (AppState.accountTracking.enabled) {
            this.stopTracking();
        } else {
            this.startTracking();
        }
    },

    startTracking() {
        const address = AppState.currentAddress;
        if (!address) {
            Utils.showToast('No address selected', 'error');
            return;
        }

        if (!AppState.wsConnected) {
            Utils.showToast('WebSocket not connected', 'error');
            return;
        }

        // Subscribe to account via WebSocket
        const success = WebSocketManager.subscribeToAccount(address);

        if (success) {
            AppState.accountTracking.enabled = true;
            AppState.accountTracking.address = address;
            AppState.accountTracking.transactions = [];

            // Update UI
            const toggleBtn = document.getElementById('toggleTrackingBtn');
            const trackingStatus = document.getElementById('trackingStatus');
            const realtimeContainer = document.getElementById('realtimeTransactions');

            toggleBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Tracking';
            toggleBtn.style.background = '#ff6347';
            toggleBtn.style.color = 'white';

            trackingStatus.style.display = 'block';
            realtimeContainer.innerHTML = '<div style="text-align: center; padding: 2rem; color: rgba(255, 255, 255, 0.5);"><i class="fas fa-spinner fa-pulse" style="font-size: 2rem;"></i><p style="margin-top: 1rem;">Waiting for transactions...</p></div>';

            Utils.showToast('Real-time tracking started', 'success');
        }
    },

    stopTracking() {
        const address = AppState.accountTracking.address;
        if (address) {
            WebSocketManager.unsubscribeFromAccount(address);
        }

        AppState.accountTracking.enabled = false;
        AppState.accountTracking.address = null;
        AppState.accountTracking.transactions = [];

        // Update UI
        const toggleBtn = document.getElementById('toggleTrackingBtn');
        const trackingStatus = document.getElementById('trackingStatus');
        const realtimeContainer = document.getElementById('realtimeTransactions');

        toggleBtn.innerHTML = '<i class="fas fa-play"></i> Start Tracking';
        toggleBtn.style.background = '#c4f82a';
        toggleBtn.style.color = '#18181b';

        trackingStatus.style.display = 'none';
        realtimeContainer.innerHTML = '<div style="text-align: center; padding: 2rem; color: rgba(255, 255, 255, 0.5);"><i class="fas fa-play-circle" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i><p>Click "Start Tracking" to monitor transactions for this address in real-time</p></div>';

        Utils.showToast('Tracking stopped', 'success');
    },

    addRealtimeTransaction(tx) {
        // Add transaction to the beginning of the array
        AppState.accountTracking.transactions.unshift(tx);

        // Keep only last 50 transactions
        if (AppState.accountTracking.transactions.length > 50) {
            AppState.accountTracking.transactions.pop();
        }

        // Update display
        this.renderRealtimeTransactions();
    },

    renderRealtimeTransactions() {
        const container = document.getElementById('realtimeTransactions');
        const transactions = AppState.accountTracking.transactions;

        if (!transactions || transactions.length === 0) {
            container.innerHTML = '<div style="text-align: center; padding: 2rem; color: rgba(255, 255, 255, 0.5);"><i class="fas fa-spinner fa-pulse" style="font-size: 2rem;"></i><p style="margin-top: 1rem;">Waiting for transactions...</p></div>';
            return;
        }

        const html = `
            <div style="margin-bottom: 1rem; color: rgba(255, 255, 255, 0.7);">
                <i class="fas fa-check-circle" style="color: #c4f82a;"></i>
                <strong>${transactions.length}</strong> transaction${transactions.length > 1 ? 's' : ''} tracked
            </div>
            <div class="transactions-list">
                ${transactions.map(tx => {
                    if (!tx.tx || !tx.tx.action) return '';

                    const action = tx.tx.action;
                    const isTransfer = action.contract === 'Coin' && action.function === 'transfer';

                    // Get status (supports both old and new format)
                    const status = Utils.getTransactionStatus(tx.receipt || tx.result);
                    const txStatus = status.statusMessage;
                    const statusColor = status.statusColor;

                    let amount = '';
                    let recipient = '';

                    if (isTransfer && action.args.length >= 2) {
                        const amountValue = action.args[1];
                        const symbol = action.args[2] || 'AMA';
                        try {
                            amount = `${parseFloat(amountValue) / 1e9} ${symbol}`;
                            recipient = action.args[0] ? Utils.formatHash(action.args[0], 12) : '';
                        } catch (e) {
                            amount = `${amountValue} ${symbol}`;
                        }
                    }

                    const timestamp = tx.tx.nonce ? new Date(tx.tx.nonce / 1000000).toLocaleTimeString() : 'Just now';

                    // Badge de finalisation pour real-time tracking
                    let finalizationBadge = '';
                    if (tx.metadata && tx.metadata.status) {
                        const isFinalized = tx.metadata.status === 'finalized';
                        finalizationBadge = `<span style="
                            display: inline-block;
                            padding: 0.15rem 0.4rem;
                            border-radius: 8px;
                            font-size: 0.65rem;
                            font-weight: bold;
                            background: transparent;
                            color: ${isFinalized ? '#0096ff' : '#ffc107'};
                            margin-left: 0.5rem;
                        " title="${isFinalized ? 'Finalized' : 'Committed'}"><i class="fas fa-${isFinalized ? 'lock' : 'clock'}"></i></span>`;
                    }

                    return `
                        <div class="transaction-item" onclick="SearchManager.showTransactionFromHash('${tx.hash}')" style="border-left: 3px solid ${statusColor}; animation: slideInRight 0.3s ease;">
                            <div class="tx-main-info">
                                <div class="tx-hash">${Utils.formatHash(tx.hash, 16)}</div>
                                <div class="tx-function">${action.function}</div>
                                <span style="font-size: 0.8em; color: ${statusColor}; margin-left: 0.5rem;">${txStatus.replace(/^:/, '').toUpperCase()}</span>
                                ${finalizationBadge}
                            </div>
                            <div class="tx-details">
                                ${isTransfer ?
                                    `<div>From: <span style="color: #c4f82a;">${Utils.formatHash(tx.tx.signer, 12)}</span></div>
                                     ${recipient ? `<div>To: <span style="color: #c4f82a;">${Utils.formatHash(recipient, 12)}</span></div>` : ''}` :
                                    `<div>Signer: <span style="color: #c4f82a;">${Utils.formatHash(tx.tx.signer, 12)}</span></div>`
                                }
                                <div class="tx-contract">${action.contract}</div>
                            </div>
                            <div class="tx-meta">
                                ${amount ? `<div class="tx-amount">${amount}</div>` : ''}
                                ${(tx.receipt || tx.result) && (tx.receipt || tx.result).exec_used ? `<div style="font-size: 0.8em; color: rgb(255, 193, 7);">Gas: ${((tx.receipt || tx.result).exec_used / 1e9).toFixed(4)}</div>` : ''}
                                <div class="tx-time">${timestamp}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        container.innerHTML = html;
    }
};

// API Calls
const API = {
    async request(endpoint) {
        try {
            const response = await fetch(`${API_BASE}${endpoint}`);
            const data = await response.json();
            if (data.error === 'ok' || data.error === ':ok' || !data.error) {
                return data;
            }
            throw new Error(data.error || 'API Error');
        } catch (error) {
            console.error('API Request failed:', error);
            throw error;
        }
    },

    // Statistiques de la chaîne
    async getStats() {
        return await this.request('/api/chain/stats');
    },

    // Dernier block
    async getTip() {
        return await this.request('/api/chain/tip');
    },

    // Blocks par hauteur
    async getBlocksByHeight(height) {
        return await this.request(`/api/chain/height_with_txs/${height}`);
    },

    // Block par hash
    async getBlock(hash) {
        return await this.request(`/api/chain/entry/${hash}`);
    },

    // Transaction par ID
    async getTransaction(txId) {
        return await this.request(`/api/chain/tx/${txId}`);
    },

    // Lecture brute du contract state par préfixe (réponse binaire vecpak)
    async getContractPrefix(prefix) {
        const response = await fetch(`${API_BASE}/api/contract/get_prefix`, { method: 'POST', body: prefix });
        if (!response.ok) throw new Error(`get_prefix HTTP ${response.status}`);
        return new Uint8Array(await response.arrayBuffer());
    },

    // Transactions dans un block
    async getTransactionsByEntry(entryHash) {
        return await this.request(`/api/chain/txs_in_entry/${entryHash}`);
    },

    // Entry (bloc) avec filtrage optionnel par fonction
    async getEntry(entryHash, filterFunction = null) {
        const filter = filterFunction ? `?filter_on_function=${filterFunction}` : '';
        return await this.request(`/api/chain/hash/${entryHash}${filter}`);
    },

    // Balance d'une adresse
    async getBalance(address, symbol = 'AMA') {
        return await this.request(`/api/wallet/balance/${address}/${symbol}`);
    },

    // Toutes les balances d'une adresse
    async getAllBalances(address) {
        return await this.request(`/api/wallet/balance_all/${address}`);
    },

    // Historique des transactions d'une adresse
    async getAddressTransactions(address, filters = {}) {
        const params = new URLSearchParams({
            limit: filters.limit || '20',
            offset: filters.offset || '0',
            sort: filters.sort || 'desc',
            ...filters
        });
        return await this.request(`/api/chain/tx_events_by_account/${address}?${params}`);
    },

    // Rich List - Top addresses by balance
    async getRichList() {
        return await this.request('/api/contract/richlist');
    },

    // PFLOPS Historical Data
    async getPflopData() {
        try {
            // Ajouter un timestamp pour éviter le cache
            const timestamp = Date.now();
            const response = await fetch(`/pflops_data.json?t=${timestamp}`, {
                cache: 'no-cache'
            });
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error loading PFLOPS data:', error);
            throw error;
        }
    },

    // Validators scores from current epoch
    async getValidators() {
        return await this.request('/api/epoch/score');
    }

};

// Gestion des pages
const PageManager = {
    init() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                this.showPage(page);
            });
        });

        // Liens "Voir tout"
        document.querySelectorAll('.view-all').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                this.showPage(page);
            });
        });

        // Gérer les URLs au chargement
        this.initUrlRouting();

        // Afficher la page d'accueil par défaut ou parser l'URL actuelle
        const urlData = this.parseUrl();
        this.showPage(urlData.page, false, urlData.params);
    },

    showPage(pageName, updateUrl = true, params = null) {
        // Stop account tracking if leaving address page
        if (AppState.currentPage === 'address' && pageName !== 'address' && AppState.accountTracking.enabled) {
            AccountTracker.stopTracking();
        }

        // Cacher toutes les pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Mettre à jour la navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });

        // Afficher la page demandée
        const targetPage = document.getElementById(pageName);
        if (targetPage) {
            targetPage.classList.add('active');
            AppState.currentPage = pageName;

            // Mettre à jour l'URL
            if (updateUrl) {
                this.updateUrl(pageName, params);
            }

            // Charger les données de la page
            this.loadPageData(pageName, params);
        }
    },

    updateUrl(pageName, params = null) {
        let url = '/';

        switch (pageName) {
            case 'address':
                if (params && params.address) {
                    url = `/network/address/${params.address}`;
                }
                break;
            case 'block':
                if (params && params.blockNumber) {
                    url = `/network/tip/${params.blockNumber}`;
                }
                break;
            case 'transaction':
                if (params && params.txHash) {
                    url = `/network/tx/${params.txHash}`;
                }
                break;
            case 'home':
                url = '/';
                break;
            default:
                url = `/${pageName}`;
                break;
        }

        // Conserver la query string (ex. ?network=testnet) lors de la navigation
        history.pushState({ page: pageName, params }, '', url + window.location.search);
    },

    parseUrl() {
        // Vérifier d'abord le hash pour les URLs de fallback
        let path = window.location.pathname;
        if (window.location.hash && window.location.hash.startsWith('#/')) {
            path = window.location.hash.substring(1); // Enlever le #
        }

        const pathParts = path.split('/').filter(part => part);

        if (pathParts.length === 0) {
            return { page: 'home', params: null };
        }

        // New format: /network/type/value (3 parts)
        if (pathParts.length === 3 && pathParts[0] === 'network') {
            const [, type, value] = pathParts;

            if (type === 'address') {
                AppState.currentAddress = value;
                return { page: 'address', params: { address: value } };
            }

            if (type === 'tip') {
                return { page: 'block', params: { blockNumber: value } };
            }

            if (type === 'tx') {
                return { page: 'transaction', params: { txHash: value } };
            }
        }

        // Old format: /type/value (2 parts) - keep for backward compatibility
        if (pathParts.length === 2) {
            const [type, value] = pathParts;

            if (type === 'address') {
                AppState.currentAddress = value;
                return { page: 'address', params: { address: value } };
            }

            if (type === 'block' || type === 'tip') {
                return { page: 'block', params: { blockNumber: value } };
            }

            if (type === 'transaction' || type === 'tx') {
                return { page: 'transaction', params: { txHash: value } };
            }
        }

        // Page simple (blocks, transactions, richlist, validators, vaults, pflops)
        if (['blocks', 'transactions', 'richlist', 'validators', 'vaults', 'pflops'].includes(pathParts[0])) {
            return { page: pathParts[0], params: null };
        }

        return { page: 'home', params: null };
    },

    initUrlRouting() {
        // Gérer le bouton retour/avant du navigateur
        window.addEventListener('popstate', (event) => {
            if (event.state) {
                this.showPage(event.state.page, false, event.state.params);
            } else {
                const urlData = this.parseUrl();
                this.showPage(urlData.page, false, urlData.params);
            }
        });
    },

    async loadPageData(pageName, params = null) {
        console.log('Loading page:', pageName, 'with params:', params);

        // Clear validators auto-refresh interval when leaving the page
        if (pageName !== 'validators' && AppState.validatorsInterval) {
            clearInterval(AppState.validatorsInterval);
            AppState.validatorsInterval = null;
        }

        switch (pageName) {
            case 'home':
                await this.loadHomePage();
                break;
            case 'blocks':
                await this.loadBlocksPage();
                break;
            case 'transactions':
                await this.loadTransactionsPage();
                break;
            case 'richlist':
                await this.loadRichlistPage();
                break;
            case 'validators':
                await this.loadValidatorsPage();
                break;
            case 'vaults':
                await this.loadVaults();
                break;
            case 'pflops':
                await this.loadPflopPage();
                break;
            case 'block':
                await this.loadBlockPage(params);
                break;
            case 'transaction':
                await this.loadTransactionPage(params);
                break;
            case 'address':
                await this.loadAddressPage();
                break;
        }
    },

    async loadHomePage() {
        try {
            // Charger les statistiques
            const statsData = await API.getStats();
            if (statsData.stats) {
                AppState.stats = statsData.stats;
                AppState.lastHeight = statsData.stats.height;  // Initialiser la hauteur
                this.updateStats(statsData.stats);
            }
            this.loadTreasury();

            // Charger les derniers blocks
            await this.loadLatestBlocks();

            // Charger les dernières transactions
            await this.loadLatestTransactions();

        } catch (error) {
            console.error('Error loading home page:', error);
            Utils.showToast('Error loading data', 'error');
        }
    },

    // Section Vaults : lit les vaults LockupVault directement depuis le contract
    // state (get_prefix + décodage vecpak côté client) et les commissions des
    // validateurs associés.
    // Récupère et décode tous les vaults (partagé entre les pages Vaults et Validators)
    async fetchVaults() {
        // En navigation directe, les stats (epoch courant) ne sont pas encore chargées
        if (!AppState.stats) {
            const statsData = await API.getStats();
            if (statsData.stats) AppState.stats = statsData.stats;
        }

        const [vaultsBin, commissionsBin] = await Promise.all([
            API.getContractPrefix('bic:lockup_vault:vault:'),
            API.getContractPrefix('bic:lockup_vault:validator_commission:'),
        ]);

        const epoch = Math.floor((AppState.stats?.height || 0) / 100000);
        const td = new TextDecoder();

        // commissions par validateur (clé = pk 48 octets)
        const commissions = {};
        for (const { key, value } of Vecpak.decodePrefixListing(commissionsBin)) {
            commissions[Vecpak.base58Encode(key)] = Vecpak.decodeTerm(value, { o: 0 });
        }

        return Vecpak.decodePrefixListing(vaultsBin).map(({ key, value }) => {
            const v = Vecpak.decodeTerm(value, { o: 0 });
            // clé = <owner 48 octets>:<index>
            const owner = Vecpak.base58Encode(key.slice(0, 48));
            const index = parseInt(td.decode(key.slice(49)), 10);

            // un changement de validateur en attente s'applique à partir de son epoch
            const pendingEpoch = v.validator_pending_epoch;
            const pendingApplied = pendingEpoch !== null && pendingEpoch !== undefined && epoch >= Number(pendingEpoch);
            const validatorPk = pendingApplied ? v.validator_pending : v.validator;
            const pendingPk = !pendingApplied && v.validator_pending ? v.validator_pending : null;

            // Commission du validateur : même résolution que NodeStatsGen.commission/3 —
            // un set_commission met {pending_bps, pending_epoch} en file ; avant cet epoch
            // l'ancien taux reste effectif et le changement est exposé comme "pending".
            // On préfère la sortie stats du node quand elle est disponible.
            let commissionBps = null;
            let commissionPending = null;
            if (validatorPk) {
                const b58 = Vecpak.base58Encode(validatorPk);
                const statsV = AppState.stats?.validators?.[b58];
                if (statsV && statsV.commission_bps !== undefined) {
                    commissionBps = Number(statsV.commission_bps);
                    commissionPending = statsV.commission_pending
                        ? { bps: Number(statsV.commission_pending.bps), epoch: Number(statsV.commission_pending.epoch) }
                        : null;
                } else {
                    const c = commissions[b58];
                    if (!c) {
                        commissionBps = 0;
                    } else if (epoch >= Number(c.pending_epoch)) {
                        commissionBps = Number(c.pending_bps);
                    } else {
                        commissionBps = Number(c.bps);
                        commissionPending = { bps: Number(c.pending_bps), epoch: Number(c.pending_epoch) };
                    }
                }
            }

            const epochs = Number(v.mature_epoch - v.created_epoch);
            return {
                index,
                owner,
                tier: td.decode(v.type),
                lockedFlat: v.amount + v.accrued,
                rateBps: Number(v.rate_bps || 0n),
                months: Math.round(epochs / 51.84), // 1.728 epochs/jour x 30 jours
                epochs,
                matureEpoch: Number(v.mature_epoch),
                validator: validatorPk ? Vecpak.base58Encode(validatorPk) : null,
                pendingValidator: pendingPk ? Vecpak.base58Encode(pendingPk) : null,
                pendingEpoch: pendingEpoch !== null && pendingEpoch !== undefined ? Number(pendingEpoch) : null,
                commissionBps,
                commissionPending,
            };
        });
    },

    async loadVaults() {
        const container = document.getElementById('vaultsContainer');
        try {
            const vaults = await this.fetchVaults();

            // APY décroissant, puis index croissant
            vaults.sort((a, b) => (b.rateBps - a.rateBps) || (a.index - b.index));

            // Total verrouillé : la valeur exacte du node si disponible, sinon la somme des vaults
            const totalFlat = vaults.reduce((sum, v) => sum + v.lockedFlat, 0n);
            const totalAma = AppState.stats?.total_locked ?? Number(totalFlat) / 1e9;
            document.getElementById('vaultsTotalLocked').textContent =
                `${Math.round(totalAma).toLocaleString('en-US')} AMA`;

            this.renderVaultsTable(vaults, container);
        } catch (error) {
            console.error('Error loading vaults:', error);
            container.innerHTML = '<p style="color: #a1a1aa; padding: 1rem;">Unable to load vaults.</p>';
        }
    },

    // Détail du Vault APY d'un validateur : liste des vaults adossés et leur APY
    showValidatorApyBreakdown(address) {
        const entry = AppState.validatorsByAddress?.[address];
        if (!entry || !entry.backingVaults || entry.backingVaults.length === 0) return;

        const fmtAma = flat => (Number(flat) / 1e9).toLocaleString('en-US', { maximumFractionDigits: 2 });
        const totalStaked = Number(entry.stakedFlat);
        const backing = [...entry.backingVaults].sort((a, b) => Number(b.lockedFlat - a.lockedFlat));

        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="participation-help">
                <h2><i class="fas fa-lock"></i> Vault APY Breakdown <span class="participation-value">${(entry.apyBps / 100).toLocaleString('en-US', { maximumFractionDigits: 2 })}%</span></h2>
                <p>Vaults backing validator
                    <span onclick="BlockExplorer.viewAddress('${address}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline; font-family: monospace; word-break: break-all;">${address}</span>.
                    The displayed APY is the average of each vault's APY weighted by its locked amount.
                </p>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 60px;">#</th>
                            <th style="text-align: center;">Tier</th>
                            <th style="text-align: right;">Locked</th>
                            <th style="text-align: right;">Share</th>
                            <th style="text-align: right;">APY</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${backing.map(v => `
                            <tr>
                                <td>${v.index}</td>
                                <td style="text-align: center;"><span class="tier-badge tier-${v.tier}">${v.tier.toUpperCase()}</span></td>
                                <td style="text-align: right; font-weight: 600;">${fmtAma(v.lockedFlat)} AMA</td>
                                <td style="text-align: right; color: #a1a1aa;">${(Number(v.lockedFlat) / totalStaked * 100).toLocaleString('en-US', { maximumFractionDigits: 2 })}%</td>
                                <td style="text-align: right; font-weight: 600; color: #c4f82a;">${(v.rateBps / 100).toLocaleString('en-US')}%</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        document.getElementById('modal').style.display = 'block';
    },

    renderVaultsTable(vaults, container) {
        if (vaults.length === 0) {
            container.innerHTML = '<p style="color: #a1a1aa; padding: 1rem;">No vaults yet.</p>';
            return;
        }

        const fmtAma = flat => (Number(flat) / 1e9).toLocaleString('en-US', { maximumFractionDigits: 2 });
        const addrLink = b58 => `
            <span onclick="BlockExplorer.viewAddress('${b58}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">
                ${Utils.formatHash(b58, 12)}
            </span>`;

        container.innerHTML = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th style="width: 60px;">#</th>
                        <th>Owner</th>
                        <th style="text-align: right;">Locked</th>
                        <th style="text-align: center;">Duration</th>
                        <th style="text-align: right;">APY</th>
                        <th>Validator</th>
                        <th style="text-align: right;">Commission</th>
                    </tr>
                </thead>
                <tbody>
                    ${vaults.map(v => `
                        <tr>
                            <td>${v.index}</td>
                            <td>${addrLink(v.owner)}</td>
                            <td style="text-align: right; font-weight: 600;">${fmtAma(v.lockedFlat)} AMA</td>
                            <td style="text-align: center;">
                                <span class="tier-badge tier-${v.tier}">${v.tier.toUpperCase()}</span>
                                ${v.months} months
                            </td>
                            <td style="text-align: right; font-weight: 600; color: #c4f82a;">${(v.rateBps / 100).toLocaleString('en-US')}%</td>
                            <td>
                                ${v.validator ? addrLink(v.validator)
                                    : v.pendingValidator ? `${addrLink(v.pendingValidator)} <span class="vault-pending" title="Applies at epoch ${v.pendingEpoch}">pending e${v.pendingEpoch}</span>`
                                    : '<span style="color: #666;">—</span>'}
                            </td>
                            <td style="text-align: right;">
                                ${v.commissionBps !== null
                                    ? `${(v.commissionBps / 100).toLocaleString('en-US')}%${v.commissionPending
                                        ? ` <span class="vault-pending" title="Commission changes to ${(v.commissionPending.bps / 100).toLocaleString('en-US')}% at epoch ${v.commissionPending.epoch}">&rarr; ${(v.commissionPending.bps / 100).toLocaleString('en-US')}% e${v.commissionPending.epoch}</span>`
                                        : ''}`
                                    : '<span style="color: #666;">—</span>'}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    },

    updateStats(stats) {
        // Calculer l'epoch basé sur la hauteur (100,000 blocks par epoch)
        const currentEpoch = Math.floor((stats.height || 0) / 100000);

        // Animer le changement de hauteur avec effet flip
        this.animateHeight(stats.height || 0);

        // A figure the node did not send shows a dash, never 0
        const setTile = (id, text) => {
            const el = document.getElementById(id);
            el.textContent = text ?? '—';
            el.parentElement.classList.toggle('is-unknown', text == null);
        };
        const num = v => (v === undefined || v === null || !Number.isFinite(Number(v)) ? null : Number(v));
        const pflops = num(stats.pflops);
        const tps = num(stats.txs_per_sec);

        setTile('currentEpoch', stats.height ? currentEpoch.toLocaleString('en-US') : null);
        setTile('pflopsStat', pflops === null ? null : pflops.toFixed(2));
        setTile('tpsStat', tps === null ? null : tps.toFixed(1));

        // Participation : pflops mesurés vs cible de 100 peta-AMAFLOPS, plancher à 10%
        const TARGET_PFLOPS = 100;
        setTile('participationStat', pflops === null ? null : `${Math.max(10, (pflops / TARGET_PFLOPS) * 100).toFixed(0)}%`);

        this.updateSupplyCard(stats);

        AppState.stats = stats;
    },

    // Supply card: exact figures from chain/stats. A WebSocket push can leave a
    // field out, so the last known value is kept; a figure that was never
    // received stays a dash, never 0.
    updateSupplyCard(stats) {
        const seen = this.supplySeen || (this.supplySeen = {});
        for (const key of ['circulating', 'total_supply', 'burned', 'total_locked']) {
            const value = Number(stats[key]);
            if (stats[key] !== undefined && stats[key] !== null && Number.isFinite(value)) seen[key] = value;
        }

        const { circulating: nodeCirculating, total_supply: total, burned } = seen;
        // The node counts the foundation's free AMA as circulating. It is not, so it
        // is taken off here; until the treasury is known, circulating stays a dash.
        const treasury = this.treasury || null;
        const ecosystem = treasury ? treasury.ecosystem : null;
        const foundationFree = treasury ? treasury.free + (ecosystem ? ecosystem.free : 0) : 0;
        const circulating = nodeCirculating !== undefined && treasury
            ? Math.max(0, nodeCirculating - foundationFree)
            : undefined;
        // Max supply is the 1,000,000,000 AMA hard cap. The node's total_supply_y30
        // is only what emission reaches in 30 years, not the cap.
        const max = MAX_SUPPLY;
        const fmt = v => Math.round(v).toLocaleString('en-US');
        const set = (id, value) => {
            const el = document.getElementById(id);
            if (!el) return;
            const known = value !== undefined;
            el.textContent = known ? fmt(value) : '—';
            el.parentElement.classList.toggle('is-unknown', !known);
        };

        set('circulatingSupply', circulating);
        set('supplyTotal', total);
        set('supplyMax', max);
        set('burntSupplyStat', burned);
        const treasuryAll = treasury ? treasury.free + treasury.locked : undefined;
        const ecosystemAll = ecosystem ? ecosystem.free + ecosystem.locked : undefined;
        set('supplyTreasury', treasuryAll);
        // With no ecosystem wallet set, the cell keeps its "Coming" text.
        if (ECOSYSTEM_WALLETS.length) {
            const cell = document.getElementById('supplyEcosystemValue');
            if (cell && !document.getElementById('supplyEcosystem')) {
                cell.innerHTML = '<span id="supplyEcosystem">—</span><span class="supply-unit">AMA</span>';
            }
            set('supplyEcosystem', ecosystemAll);
        }
        // total_supply leaves burned coins out, so they are taken off here too
        const allKnown = total !== undefined && max !== undefined && burned !== undefined;
        set('supplyNotMined', allKnown ? Math.max(0, max - total - burned) : undefined);

        // The bar and the share line need circulating and the max cap. Staking
        // is shown as "Coming", so the bar carries circulating supply only.
        const known = circulating !== undefined && max > 0;
        const pct = v => Math.min(100, Math.max(0, (v / max) * 100));
        document.getElementById('supplyBarCirc').style.width = known ? `${pct(circulating)}%` : '0';
        document.getElementById('supplyBarTreasury').style.width = known ? `${pct(treasuryAll)}%` : '0';
        document.getElementById('supplyBarEcosystem').style.width = known && ecosystemAll !== undefined ? `${pct(ecosystemAll)}%` : '0';
        document.getElementById('supplyShare').textContent = known ? `${shareText(pct(circulating))}% of ${fmt(max)} max` : '';
        document.getElementById('supplyCardBar').setAttribute('aria-label', known
            ? `Circulating ${fmt(circulating)} AMA, Treasury ${fmt(treasuryAll)} AMA${ecosystemAll !== undefined ? `, Ecosystem ${fmt(ecosystemAll)} AMA` : ''} of ${fmt(max)} AMA maximum supply`
            : 'Supply figures are not available right now');
    },

    // Treasury = free balance plus locked vaults of the treasury wallets. Loaded
    // on a home visit; unknown (dashes) unless every wallet answers in full.
    async loadTreasury() {
        // A balance counts only as a finite, non-negative number of AMA. The node's
        // "flat" value is too large for a JS number, so the AMA figure is read.
        const ama = v => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);
        // Only the newest load may publish, so a slow older answer can't bring back
        // a figure after a newer load has failed.
        const run = this.treasuryRun = (this.treasuryRun || 0) + 1;
        // A figure read less than a minute ago is shown again as it is.
        if (this.treasury && Date.now() - this.treasuryAt < 60000) {
            this.updateSupplyCard({});
            return;
        }
        // The figure is as old as the start of its load, however long the reads take.
        const startedAt = Date.now();
        let treasury = null;
        try {
            // Every balance is read live and in one go, so a move between two
            // foundation wallets has the least chance of being counted twice or
            // missed. (The rich list is cached for up to an hour.)
            const wallets = [...TREASURY_WALLETS, ...ECOSYSTEM_WALLETS];
            const balances = await Promise.all(wallets.map(pk => API.getBalance(pk, 'AMA')));
            if (run !== this.treasuryRun) return;
            const free = balances.map(balance => {
                const amount = ama(balance && balance.balance && balance.balance.float);
                if (amount === null) throw new Error('no balance for a foundation wallet');
                return amount;
            });
            // Vaults change rarely; they are read a few wallets at a time.
            const locked = [];
            for (let i = 0; i < wallets.length; i += 12) {
                const lists = await Promise.all(wallets.slice(i, i + 12).map(pk => this.readWalletVaults(pk)));
                if (run !== this.treasuryRun) return;
                for (const vaults of lists) {
                    locked.push(vaults.reduce((sum, { v }) => {
                        const held = BigInt(v.amount || 0n) + BigInt(v.accrued || 0n) - BigInt(v.claimed || 0n);
                        return held > 0n ? sum + held : sum;
                    }, 0n));
                }
            }
            const part = (from, to) => ({
                free: free.slice(from, to).reduce((sum, v) => sum + v, 0),
                locked: Number(locked.slice(from, to).reduce((sum, v) => sum + v, 0n)) / 1e9,
            });
            const split = TREASURY_WALLETS.length;
            treasury = { ...part(0, split), ecosystem: ECOSYSTEM_WALLETS.length ? part(split, wallets.length) : null };
        } catch (error) {
            console.error('Treasury figure not loaded:', error);
        }
        if (run !== this.treasuryRun) return;
        this.treasury = treasury;
        this.treasuryAt = startedAt;
        this.updateSupplyCard({});
    },

    // Every vault of one wallet, read straight from the contract state with the
    // owner's own key prefix, so only its vaults load.
    async readWalletVaults(address) {
        const owner = Vecpak.base58Decode(address);
        const enc = new TextEncoder();
        const head = enc.encode('bic:lockup_vault:vault:');
        const prefix = new Uint8Array(head.length + owner.length + 1);
        prefix.set(head, 0);
        prefix.set(owner, head.length);
        prefix.set(enc.encode(':'), head.length + owner.length);
        const bin = await API.getContractPrefix(prefix);
        const td = new TextDecoder();
        return Vecpak.decodePrefixListing(bin)
            .map(({ key, value }) => ({ key: td.decode(key), v: Vecpak.decodeTerm(value, { o: 0 }) }));
    },

    showBurnHelp() {
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="participation-help">
                <h2 class="burn-title"><i class="fas fa-fire"></i> Burned supply <span class="participation-value burn-value">${document.getElementById('burntSupplyStat').textContent} AMA</span></h2>
                <p>Each transaction burns <strong class="burn-accent">50% of the AMA</strong> paid in fees. The burnt AMA is destroyed at the protocol level and removed from the supply forever.</p>
                <div class="participation-highlights">
                    <div class="highlight-box highlight-amber">
                        <strong>Permanently removed</strong>
                        <span>Burnt AMA can never re-enter circulation — it is subtracted from the supply for good.</span>
                    </div>
                    <div class="highlight-box highlight-green">
                        <strong>Deflationary</strong>
                        <span>The more the network is used, the more AMA is burnt, reducing supply as activity grows.</span>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('modal').style.display = 'block';
    },

    // Répartition de la supply : circulant + verrouillé vs caps d'émission 3 ans / 30 ans
    showSupplyHelp() {
        const s = AppState.stats || {};
        // Same figures as the card: the treasury's free AMA is not circulating, and
        // while the treasury is unknown circulating is a dash, never the node's number.
        const seen = PageManager.supplySeen || {};
        const circKnown = seen.circulating !== undefined;
        const nodeCirculating = circKnown ? seen.circulating : 0;
        const treasury = PageManager.treasury || null;
        const ecosystem = treasury ? treasury.ecosystem : null;
        const foundationFree = treasury ? treasury.free + (ecosystem ? ecosystem.free : 0) : 0;
        const circulating = treasury && circKnown ? Math.max(0, nodeCirculating - foundationFree) : null;
        // The last locked figure the node sent; a stats update without it keeps the old one.
        const lockedKnown = seen.total_locked !== undefined;
        const locked = lockedKnown ? seen.total_locked : 0;
        const treasuryAll = treasury ? treasury.free + treasury.locked : 0;
        const ecosystemAll = ecosystem ? ecosystem.free + ecosystem.locked : 0;
        // Vaults outside the foundation: miners, investors and team.
        const otherLocked = Math.max(0, locked - (treasury ? treasury.locked : 0) - (ecosystem ? ecosystem.locked : 0));
        // Without the treasury figure the foundation's vaults can't be told apart.
        const lockedLabel = treasury ? 'Locked for miners, investors and team' : 'Locked in vaults';
        const y3 = s.total_supply_y3 || 804065972;
        const y30 = s.total_supply_y30 || 1000000000;

        const pct = v => Math.max(0, (v / y30) * 100);
        const circPct = circulating === null ? 0 : pct(circulating);
        const lockedPct = pct(otherLocked);
        const treasuryPct = pct(treasuryAll);
        const ecosystemPct = pct(ecosystemAll);
        const y3Pct = lockedKnown ? pct(y3 - nodeCirculating - locked) : 0;
        // The last segment takes what is left, so the bar never runs past 100%.
        const circSegPct = circulating === null ? pct(nodeCirculating) : circPct;
        const y30Pct = lockedKnown ? Math.max(0, 100 - circSegPct - treasuryPct - ecosystemPct - lockedPct - y3Pct) : 0;
        const fmt = v => Math.round(v).toLocaleString('en-US');

        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="participation-help">
                <h2><i class="fas fa-coins"></i> AMA Supply</h2>
                <p>Where the supply stands today against the protocol emission caps: what already circulates, what is locked in vaults, and how much can still be emitted within <strong>3 years</strong> (${Utils.formatNumber(y3)}) and within <strong>30 years</strong> (${Utils.formatNumber(y30)}). The hard cap is ${Utils.formatNumber(MAX_SUPPLY)} AMA.</p>

                <div class="supply-bar">
                    ${circulating === null
                        ? `<div class="supply-seg" style="width: ${pct(nodeCirculating)}%"></div>`
                        : `<div class="supply-seg supply-circ" style="width: ${circPct}%" title="Circulating: ${fmt(circulating)} AMA"></div>`}
                    ${treasuryAll > 0 ? `<div class="supply-seg supply-treasury" style="width: ${treasuryPct}%" title="Treasury: ${fmt(treasuryAll)} AMA"></div>` : ''}
                    ${ecosystemAll > 0 ? `<div class="supply-seg supply-ecosystem" style="width: ${ecosystemPct}%" title="Ecosystem: ${fmt(ecosystemAll)} AMA"></div>` : ''}
                    <div class="supply-seg supply-locked" style="width: ${lockedPct}%" title="${lockedLabel}: ${fmt(otherLocked)} AMA"></div>
                    <div class="supply-seg supply-y3" style="width: ${y3Pct}%" title="Still emittable within 3 years: ${fmt(Math.max(0, y3 - nodeCirculating - locked))} AMA"></div>
                    <div class="supply-seg supply-y30" style="width: ${y30Pct}%" title="Emittable between 3 and 30 years: ${fmt(y30 - y3)} AMA"></div>
                </div>
                <div class="supply-scale">
                    <span class="supply-tick" style="left: ${pct(y3)}%">&#9650; 3y emission &middot; ${Utils.formatNumber(y3)}</span>
                    <span class="supply-tick supply-tick-end">30y emission &middot; ${Utils.formatNumber(y30)}</span>
                </div>

                <div class="supply-legend">
                    <div><span class="supply-swatch supply-circ"></span> Circulating <strong>${circulating === null ? '—' : `${fmt(circulating)} AMA`}</strong> <span class="supply-pct">${circulating === null ? '' : `${shareText(circPct)}%`}</span></div>
                    ${treasuryAll > 0 ? `<div><span class="supply-swatch supply-treasury"></span> Treasury <strong>${fmt(treasuryAll)} AMA</strong> <span class="supply-pct">${treasuryPct.toFixed(1)}%</span></div>` : ''}
                    ${ecosystemAll > 0 ? `<div><span class="supply-swatch supply-ecosystem"></span> Ecosystem <strong>${fmt(ecosystemAll)} AMA</strong> <span class="supply-pct">${ecosystemPct.toFixed(1)}%</span></div>` : ''}
                    <div><span class="supply-swatch supply-locked"></span> ${lockedLabel} <strong>${lockedKnown ? `${fmt(otherLocked)} AMA` : '—'}</strong> <span class="supply-pct">${lockedKnown ? `${lockedPct.toFixed(1)}%` : ''}</span></div>
                    <div><span class="supply-swatch supply-y3"></span> Emittable within 3y <strong>${lockedKnown ? `${fmt(Math.max(0, y3 - nodeCirculating - locked))} AMA` : '—'}</strong> <span class="supply-pct">${lockedKnown ? `${y3Pct.toFixed(1)}%` : ''}</span></div>
                    <div><span class="supply-swatch supply-y30"></span> Emittable 3y &rarr; 30y <strong>${fmt(y30 - y3)} AMA</strong> <span class="supply-pct">${lockedKnown ? `${y30Pct.toFixed(1)}%` : ''}</span></div>
                </div>
                <p class="participation-note">Percentages are relative to the 30 year emission of ${Utils.formatNumber(y30)} AMA.</p>
            </div>
        `;
        document.getElementById('modal').style.display = 'block';
    },

    showParticipationHelp() {
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="participation-help">
                <h2><i class="fas fa-percent"></i> Participation <span class="participation-value">${document.getElementById('participationStat').textContent}</span></h2>
                <p>The network measures total solving compute in <strong>AMAFLOPS</strong> — like FLOPS, but not standard floating-point ops, since every solve attempt includes a blake3 step. It targets <strong>100 peta-AMAFLOPS</strong> and pays out that percentage of the solver emission each epoch. The rest accrues — it is not handed to a small set of miners.</p>
                <div class="participation-highlights">
                    <div class="highlight-box">
                        <strong>Paid per compute</strong>
                        <span>You earn your compute's share of the 100 peta-AMAFLOPS target — a fixed rate per card while participation is 10&ndash;100%.</span>
                    </div>
                    <div class="highlight-box highlight-green">
                        <strong>No dilution</strong>
                        <span>Run 1 GPU, add 100 more &rarr; earn 101&times; the per-card rate. New miners never shrink your rewards below the 100 target.</span>
                    </div>
                    <div class="highlight-box highlight-amber">
                        <strong>10% floor</strong>
                        <span>At least 10% always pays out. Below the floor, fewer miners split it — each card earns <em>more</em>.</span>
                    </div>
                </div>
                <p class="participation-note">Above the 100 target the budget caps and extra solving power dilutes; emission decays &asymp;0.3%/day.</p>
            </div>
        `;
        document.getElementById('modal').style.display = 'block';
    },

    animateHeight(newHeight) {
        const heightElement = document.getElementById('currentHeight');
        const newHeightStr = newHeight.toLocaleString('en-US');

        // Mise à jour directe sans animation
        heightElement.textContent = newHeight > 0 ? newHeightStr : '—';
        heightElement.parentElement.classList.toggle('is-unknown', !(newHeight > 0));
        heightElement.setAttribute('data-height', newHeightStr);
    },

    async loadLatestBlocks() {
        try {
            if (!AppState.stats || !AppState.stats.height) return;

            const currentHeight = AppState.stats.height;
            const blocks = [];

            // Charger les 10 derniers blocks
            for (let i = 0; i < 10; i++) {
                const height = currentHeight - i;
                if (height < 0) break;

                try {
                    const blockData = await API.request(`/api/chain/height/${height}`);
                    if (blockData.entries && blockData.entries.length > 0) {
                        // Check if block already exists (from WebSocket)
                        const existingBlock = AppState.latestBlocks.find(b => b.hash === blockData.entries[0].hash);
                        if (!existingBlock) {
                            blocks.push(blockData.entries[0]);
                        }
                    }
                } catch (error) {
                    console.warn(`Impossible de charger le block ${height}:`, error);
                }
            }

            // Merge with existing blocks from WebSocket and sort
            AppState.latestBlocks = [...AppState.latestBlocks, ...blocks];
            AppState.latestBlocks.sort((a, b) => b.header.height - a.header.height);
            AppState.latestBlocks = AppState.latestBlocks.slice(0, 10);

            await this.renderLatestBlocks(AppState.latestBlocks);
        } catch (error) {
            console.error('Error loading latest blocks:', error);
        }
    },

    async renderLatestBlocks(blocks) {
        const container = document.getElementById('latestBlocks');

        if (!blocks || blocks.length === 0) {
            container.innerHTML = '<div class="text-secondary">No blocks available</div>';
            return;
        }

        const html = blocks.map((block, index) => {
            return `
                <div class="block-item" onclick="PageManager.showPage('block', true, {blockNumber: '${block.header.height}'})">
                    <div class="block-info">
                        <h4>Block #${block.header.height}</h4>
                        <p class="text-truncate">${Utils.formatHash(block.hash, 12)}</p>
                    </div>
                    <div class="block-meta">
                        <div class="tx-count">${block.tx_count || 0} txs</div>
                    </div>
                </div>
            `;
        }).join('');

        // Stocker les blocks pour l'accès plus tard
        AppState.latestBlocks = blocks;

        container.innerHTML = html;
    },

    async loadLatestTransactions() {
        try {
            const container = document.getElementById('latestTransactions');

            if (!AppState.stats || !AppState.stats.height) {
                container.innerHTML = '<div class="text-secondary">No transactions available</div>';
                return;
            }

            const currentHeight = AppState.stats.height;
            let allTransactions = [];

            // Charger les transactions des 10 derniers blocks
            for (let i = 0; i < 10 && allTransactions.length < 10; i++) {
                const height = currentHeight - i;
                if (height < 0) break;

                try {
                    const blockData = await API.getBlocksByHeight(height);
                    if (blockData.entries && blockData.entries.length > 0) {
                        for (const entry of blockData.entries) {
                            if (entry.txs && entry.txs.length > 0) {
                                // Récupérer les détails des transactions
                                const txsData = await API.getTransactionsByEntry(entry.hash);
                                if (txsData.txs) {
                                    // Recharger chaque transaction avec les détails complets (receipts)
                                    const txsToLoad = txsData.txs.slice(0, 5);
                                    const txsWithDetails = await Promise.all(
                                        txsToLoad.map(tx => API.getTransaction(tx.hash).catch(() => tx))
                                    );
                                    allTransactions.push(...txsWithDetails);
                                }
                                if (allTransactions.length >= 10) break;
                            }
                        }
                    }
                } catch (error) {
                    console.warn(`Cannot load transactions for block ${height}:`, error);
                }
            }

            // Charger les détails complets (avec result) pour les 10 premières transactions en parallèle
            const txsToDisplay = allTransactions.slice(0, 10);
            const detailPromises = txsToDisplay.map(tx =>
                API.getTransaction(tx.hash).catch(() => tx) // Fallback sur la transaction sans détails
            );
            const txsWithDetails = await Promise.all(detailPromises);

            this.renderLatestTransactions(txsWithDetails);

        } catch (error) {
            console.error('Error loading latest transactions:', error);
            const container = document.getElementById('latestTransactions');
            container.innerHTML = '<div class="text-secondary">Error loading transactions</div>';
        }
    },

    renderLatestTransactions(transactions) {
        const container = document.getElementById('latestTransactions');

        if (!transactions || transactions.length === 0) {
            container.innerHTML = '<div class="text-secondary">No recent transactions</div>';
            return;
        }

        const html = transactions.filter(tx => tx.tx && tx.tx.action).map(tx => {
            const action = tx.tx.action;
            const isTransfer = action.contract === 'Coin' && action.function === 'transfer';

            // Extraire et formater le statut (supports both old and new format)
            const status = Utils.getTransactionStatus(tx.receipt || tx.result);
            const txStatus = status.statusMessage;
            const isSuccess = status.isSuccess;

            const formatStatus = (status) => {
                if (status === 'ok' || status === ':ok') return 'OK';
                return status
                    .replace(/^:/, '')
                    .split('_')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ');
            };

            const statusText = formatStatus(txStatus);
            const statusBadge = `<span style="
                display: inline-block;
                padding: 0.1rem 0.4rem;
                border-radius: 8px;
                font-size: 0.65rem;
                font-weight: bold;
                background: transparent;
                color: ${isSuccess ? '#32cd32' : '#ff6347'};
                margin-left: 0.3rem;
            ">${statusText}</span>`;

            // Badge de finalisation compact pour les listes
            let finalizationBadge = '';
            if (tx.metadata && tx.metadata.status) {
                const isFinalized = tx.metadata.status === 'finalized';
                finalizationBadge = `<span style="
                    display: inline-block;
                    padding: 0.1rem 0.4rem;
                    border-radius: 8px;
                    font-size: 0.6rem;
                    font-weight: bold;
                    background: transparent;
                    color: ${isFinalized ? '#0096ff' : '#ffc107'};
                    margin-left: 0.2rem;
                " title="${isFinalized ? 'Transaction finalized and immutable' : 'Transaction committed but not yet finalized'}"><i class="fas fa-${isFinalized ? 'lock' : 'clock'}"></i></span>`;
            }

            let amount = '';
            if (isTransfer && action.args.length >= 2) {
                const amountValue = action.args[1];
                const symbol = action.args[2] || 'AMA';
                try {
                    amount = `${parseFloat(amountValue) / 1e9} ${symbol}`;
                } catch (e) {
                    amount = `${amountValue} ${symbol}`;
                }
            }

            return `
                <div class="transaction-item-small" onclick="SearchManager.showTransactionFromHash('${tx.hash}')">
                    <div class="tx-info">
                        <div class="tx-hash-small">${Utils.formatHash(tx.hash, 12)}</div>
                        <div class="tx-function-small">${action.function} ${statusBadge}${finalizationBadge}</div>
                    </div>
                    <div class="tx-amount-small">
                        ${amount || action.contract}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = html;
    },

    async loadBlocksPage() {
        const container = document.getElementById('blocksContainer');
        container.innerHTML = '<div class="loading">Loading latest 20 blocks...</div>';

        try {
            if (!AppState.stats || !AppState.stats.height) {
                // Charger les stats si pas encore disponibles
                const statsData = await API.getStats();
                if (statsData.stats) {
                    AppState.stats = statsData.stats;
                }
            }

            if (!AppState.stats || !AppState.stats.height) {
                container.innerHTML = `
                    <div class="card">
                        <div class="card-content">
                            <p>Unable to load blockchain stats. Enter a block height above to search for a specific block.</p>
                        </div>
                    </div>
                `;
                return;
            }

            const currentHeight = AppState.stats.height;
            const blocks = [];

            // Charger les 20 derniers blocks
            for (let i = 0; i < 20; i++) {
                const height = currentHeight - i;
                if (height < 0) break;

                try {
                    const blockData = await API.getBlocksByHeight(height);
                    if (blockData.entries && blockData.entries.length > 0) {
                        blocks.push(...blockData.entries);
                    }
                } catch (error) {
                    console.warn(`Cannot load block ${height}:`, error);
                }
            }

            this.renderBlocksPage(blocks.slice(0, 50));
        } catch (error) {
            console.error('Error loading blocks page:', error);
            container.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>Error loading blocks. Enter a block height above to search for a specific block.</p>
                    </div>
                </div>
            `;
        }
    },

    renderBlocksPage(blocks) {
        const container = document.getElementById('blocksContainer');

        if (!blocks || blocks.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>No blocks available. Enter a block height above to search for a specific block.</p>
                    </div>
                </div>
            `;
            return;
        }

        const html = `
            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-cubes"></i> Latest 20 Blocks</h2>
                </div>
                <div class="card-content">
                    <div class="blocks-list">
                        ${blocks.map((block, index) => `
                            <div class="block-item" onclick="PageManager.showPage('block', true, {blockNumber: '${block.header.height}'})">
                                <div class="block-info">
                                    <h4>Block #${block.header.height}</h4>
                                    <p class="text-truncate">${Utils.formatHash(block.hash, 16)}</p>
                                </div>
                                <div class="block-meta">
                                    <div class="tx-count">${block.tx_count || 0} txs</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
    },

    async loadTransactionsPage() {
        const container = document.getElementById('transactionsContainer');
        container.innerHTML = '<div class="loading">Loading latest 20 transactions...</div>';

        try {
            if (!AppState.stats || !AppState.stats.height) {
                // Charger les stats si pas encore disponibles
                const statsData = await API.getStats();
                if (statsData.stats) {
                    AppState.stats = statsData.stats;
                }
            }

            if (!AppState.stats || !AppState.stats.height) {
                container.innerHTML = `
                    <div class="card">
                        <div class="card-content">
                            <p>Unable to load blockchain stats. Enter a transaction hash above to search for a specific transaction.</p>
                        </div>
                    </div>
                `;
                return;
            }

            const currentHeight = AppState.stats.height;
            let allTransactions = [];

            // Charger les transactions des derniers blocks
            for (let i = 0; i < 15 && allTransactions.length < 20; i++) {
                const height = currentHeight - i;
                if (height < 0) break;

                try {
                    const blockData = await API.getBlocksByHeight(height);
                    if (blockData.entries && blockData.entries.length > 0) {
                        for (const entry of blockData.entries) {
                            if (entry.txs && entry.txs.length > 0) {
                                // Récupérer les détails des transactions
                                const txsData = await API.getTransactionsByEntry(entry.hash);
                                if (txsData.txs) {
                                    // Recharger chaque transaction avec les détails complets (receipts)
                                    const txsWithDetails = await Promise.all(
                                        txsData.txs.map(tx => API.getTransaction(tx.hash).catch(() => tx))
                                    );
                                    allTransactions.push(...txsWithDetails);
                                }
                                if (allTransactions.length >= 20) break;
                            }
                        }
                    }
                } catch (error) {
                    console.warn(`Cannot load transactions for block ${height}:`, error);
                }
            }

            // Trier les transactions par nonce (timestamp) décroissant pour avoir les vraies dernières
            allTransactions.sort((a, b) => {
                const nonceA = a.tx?.nonce || 0;
                const nonceB = b.tx?.nonce || 0;
                return nonceB - nonceA; // Plus récent en premier
            });

            this.renderTransactionsPage(allTransactions.slice(0, 20));
        } catch (error) {
            console.error('Error loading transactions page:', error);
            container.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>Error loading transactions. Enter a transaction hash above to search for a specific transaction.</p>
                    </div>
                </div>
            `;
        }
    },

    renderTransactionsPage(transactions) {
        const container = document.getElementById('transactionsContainer');

        if (!transactions || transactions.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>No recent transactions found. Enter a transaction hash above to search for a specific transaction.</p>
                    </div>
                </div>
            `;
            return;
        }

        const html = `
            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-exchange-alt"></i> Latest 20 Transactions</h2>
                </div>
                <div class="card-content">
                    <div class="transactions-list">
                        ${transactions.filter(tx => tx.tx && tx.tx.action).map(tx => {
                            const action = tx.tx.action;
                            const isTransfer = action.contract === 'Coin' && action.function === 'transfer';

                            // Statut d'exécution
                            const status = Utils.getTransactionStatus(tx.receipt || tx.result);
                            const isSuccess = status.isSuccess;
                            const statusBadge = `<span style="
                                display: inline-block;
                                padding: 0.15rem 0.4rem;
                                border-radius: 8px;
                                font-size: 0.7rem;
                                font-weight: bold;
                                background: transparent;
                                color: ${isSuccess ? '#32cd32' : '#ff6347'};
                                margin-left: 0.3rem;
                            ">${isSuccess ? 'OK' : 'Error'}</span>`;

                            // Badge de finalisation
                            let finalizationBadge = '';
                            if (tx.metadata && tx.metadata.status) {
                                const isFinalized = tx.metadata.status === 'finalized';
                                finalizationBadge = `<span style="
                                    display: inline-block;
                                    padding: 0.15rem 0.4rem;
                                    border-radius: 8px;
                                    font-size: 0.65rem;
                                    font-weight: bold;
                                    background: transparent;
                                    color: ${isFinalized ? '#0096ff' : '#ffc107'};
                                    margin-left: 0.2rem;
                                " title="${isFinalized ? 'Finalized' : 'Committed'}"><i class="fas fa-${isFinalized ? 'lock' : 'clock'}"></i></span>`;
                            }

                            let amount = '';
                            let recipient = '';

                            if (isTransfer && action.args.length >= 2) {
                                const amountValue = action.args[1];
                                const symbol = action.args[2] || 'AMA';
                                try {
                                    amount = `${parseFloat(amountValue) / 1e9} ${symbol}`;
                                    recipient = action.args[0] ? Utils.formatHash(action.args[0], 12) : '';
                                } catch (e) {
                                    amount = `${amountValue} ${symbol}`;
                                }
                            }

                            return `
                                <div class="transaction-item" onclick="SearchManager.showTransactionFromHash('${tx.hash}')">
                                    <div class="tx-main-info">
                                        <div class="tx-hash">${Utils.formatHash(tx.hash, 16)}</div>
                                        <div class="tx-function">${action.function} ${statusBadge}${finalizationBadge}</div>
                                    </div>
                                    <div class="tx-details">
                                        ${isTransfer ?
                                            `<div>From: <span onclick="event.stopPropagation(); BlockExplorer.viewAddress('${tx.tx.signer}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">${Utils.formatHash(tx.tx.signer, 12)}</span></div>
                                             ${recipient ? `<div>To: <span onclick="event.stopPropagation(); BlockExplorer.viewAddress('${recipient.replace(/'/g, "\\\'")}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">${Utils.formatHash(recipient, 12)}</span></div>` : ''}` :
                                            `<div>Signer: <span onclick="event.stopPropagation(); BlockExplorer.viewAddress('${tx.tx.signer}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">${Utils.formatHash(tx.tx.signer, 12)}</span></div>`
                                        }
                                        <div class="tx-contract">${action.contract}</div>
                                    </div>
                                    <div class="tx-meta">
                                        ${amount ? `<div class="tx-amount">${amount}</div>` : ''}
                                        <div class="tx-time">${tx.tx?.nonce !== undefined ? new Date(tx.tx.nonce / 1000000).toLocaleString() : '-'}</div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
    },

    async loadRichlistPage() {
        const container = document.getElementById('richlistContainer');
        const totalHoldersEl = document.getElementById('totalHolders');
        const totalSupplyHeldEl = document.getElementById('totalSupplyHeld');
        const top10PercentageEl = document.getElementById('top10Percentage');

        // Show loading
        container.innerHTML = '<div class="loading">Loading rich list...</div>';

        try {
            // Get rich list data
            const data = await API.getRichList();
            const richlist = data.richlist || [];

            // Calculate statistics
            const totalHolders = richlist.length;
            const totalSupply = richlist.reduce((sum, entry) => sum + parseFloat(entry.float), 0);
            const top10Total = richlist.slice(0, 10).reduce((sum, entry) => sum + parseFloat(entry.float), 0);
            const top10Percentage = totalSupply > 0 ? ((top10Total / totalSupply) * 100).toFixed(2) : 0;

            // Update statistics
            totalHoldersEl.textContent = Utils.formatNumber(totalHolders);
            totalSupplyHeldEl.textContent = Utils.formatNumber(totalSupply) + ' AMA';
            top10PercentageEl.textContent = top10Percentage + '%';

            // Get current limit from dropdown
            const limit = parseInt(document.getElementById('richlistLimit').value) || 100;

            // Render rich list table
            this.renderRichlistTable(richlist.slice(0, limit));

        } catch (error) {
            console.error('Error loading rich list:', error);
            container.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>Error loading rich list data. Please try again later.</p>
                    </div>
                </div>
            `;
        }
    },

    async loadValidatorsPage() {
        // Clear existing interval if any
        if (AppState.validatorsInterval) {
            clearInterval(AppState.validatorsInterval);
            AppState.validatorsInterval = null;
        }

        const loadData = async () => {
            const container = document.getElementById('validatorsContainer');
            const totalValidatorsEl = document.getElementById('totalValidators');
            const totalScoreEl = document.getElementById('totalScore');
            const topValidatorEl = document.getElementById('topValidator');
            const totalBurnedEl = document.getElementById('totalBurned');

            try {
                // Stats d'abord : l'epoch courant détermine le préfixe des sets de validateurs
                const statsData = await API.getStats();
                if (statsData.stats) AppState.stats = statsData.stats;
                const burned = statsData?.stats?.burned || 0;
                const epoch = Math.floor((statsData?.stats?.height || 0) / 100000);

                // Sets de validateurs écrits pendant l'epoch courant (rollover + slashs) :
                // préfixe = 7 premiers chiffres de la hauteur paddée sur 12 → toutes les
                // écritures bic:epoch:validators:height: de l'epoch
                const trainersPrefix = 'bic:epoch:validators:height:' + String(epoch * 100000).padStart(12, '0').slice(0, 7);
                // Set de l'epoch précédente : sert à repérer les mineurs dont c'est la première epoch
                const prevPrefix = 'bic:epoch:validators:height:' + String(Math.max(epoch - 1, 0) * 100000).padStart(12, '0').slice(0, 7);

                // Validateurs par sols (score d'epoch) + vaults (stake délégué)
                const [validators, vaults, trainersBin, prevBin] = await Promise.all([
                    API.getValidators(),
                    this.fetchVaults(),
                    API.getContractPrefix(trainersPrefix).catch(() => new Uint8Array(0)),
                    API.getContractPrefix(prevPrefix).catch(() => null),
                ]);

                // Membres du set de l'epoch précédente (premier enregistrement = set complet de l'epoch).
                // null si indisponible : on ne déclare alors personne "First epoch".
                let prevSet = null;
                try {
                    const prevSets = prevBin ? Vecpak.decodePrefixListing(prevBin)
                        .map(({ key, value }) => ({ h: new TextDecoder().decode(key), set: setActive(Vecpak.decodeTerm(value, { o: 0 })) }))
                        .sort((a, b) => (a.h < b.h ? -1 : 1)) : [];
                    if (prevSets.length) prevSet = new Set(prevSets[0].set);
                } catch (e) {
                    console.error('Previous epoch set decoding failed:', e);
                }

                // Slashés = présents dans le set au début de l'epoch mais plus dans le set courant
                // (même diff que kv_get_trainers_removed côté node)
                let removedValidators = [];
                try {
                    const sets = Vecpak.decodePrefixListing(trainersBin)
                        .map(({ key, value }) => ({ h: new TextDecoder().decode(key), set: setActive(Vecpak.decodeTerm(value, { o: 0 })) }))
                        .sort((a, b) => (a.h < b.h ? -1 : 1));
                    if (sets.length > 1) {
                        const current = new Set(sets[sets.length - 1].set);
                        removedValidators = sets[0].set.filter(pk => !current.has(pk));
                    }
                } catch (e) {
                    console.error('Slashed validators detection failed:', e);
                }

                // Fusion : un validateur peut être actif par sols, par vault, ou les deux
                const byAddress = new Map();
                for (const [address, score] of validators) {
                    byAddress.set(address, { address, sols: score, stakedFlat: 0n, apyBps: null });
                }
                for (const v of vaults) {
                    if (!v.validator) continue;
                    const entry = byAddress.get(v.validator) || { address: v.validator, sols: 0, stakedFlat: 0n, weightedBps: 0n, backingVaults: [] };
                    entry.weightedBps = (entry.weightedBps || 0n) + v.lockedFlat * BigInt(v.rateBps);
                    entry.stakedFlat += v.lockedFlat;
                    (entry.backingVaults = entry.backingVaults || []).push(v);
                    byAddress.set(v.validator, entry);
                }
                // Tout membre du set courant est inclus : sans stake de vault, il n'a pu
                // y entrer qu'en minant des sols, donc il compte comme validateur "Sols"
                // même si son compteur de sols est à 0 sur l'epoch en cours.
                const statsValidators = statsData?.stats?.validators || {};
                for (const [address, sv] of Object.entries(statsValidators)) {
                    if (!sv.in_validator_set) continue;
                    const entry = byAddress.get(address) || { address, sols: 0, stakedFlat: 0n, weightedBps: 0n, backingVaults: [] };
                    entry.sols = entry.sols || Number(sv.sols || 0);
                    entry.inValidatorSet = true;
                    byAddress.set(address, entry);
                }

                // Les validateurs slashés restent affichés, marqués comme tels
                for (const address of removedValidators) {
                    const entry = byAddress.get(address) || { address, sols: 0, stakedFlat: 0n, weightedBps: 0n, backingVaults: [] };
                    entry.isSlashed = true;
                    byAddress.set(address, entry);
                }

                // APY = moyenne pondérée par le stake des vaults adossés
                for (const entry of byAddress.values()) {
                    entry.apyBps = entry.stakedFlat > 0n
                        ? Number(entry.weightedBps || 0n) / Number(entry.stakedFlat)
                        : null;
                }

                // Être validateur par vault exige au moins 1M AMA de stake (VALIDATOR_MIN_STAKE)
                const MIN_VAULT_STAKE_FLAT = 1000000000000000n; // 1M AMA
                const merged = [...byAddress.values()]
                    .filter(v => v.sols > 0 || v.inValidatorSet || v.isSlashed || v.stakedFlat >= MIN_VAULT_STAKE_FLAT)
                    .map(v => ({
                        ...v,
                        // un slashé garde son type d'origine : membre du set (au début de
                        // l'epoch pour un slashé) sans stake suffisant => Sol
                        isVaultValidator: v.stakedFlat >= MIN_VAULT_STAKE_FLAT,
                        isSolsValidator: v.sols > 0 || ((!!v.inValidatorSet || !!v.isSlashed) && v.stakedFlat < MIN_VAULT_STAKE_FLAT),
                        // Il soumet des sols sans être dans le set de l'epoch (retiré lors de
                        // l'epoch précédente, ou pas encore entré) : ses sols sont acceptées
                        // sur la chaîne mais ne comptent ni dans le total ni dans le reward
                        // (epoch::next ne paie que les solveurs présents dans le set).
                        notInSet: v.sols > 0 && !v.inValidatorSet && !v.isSlashed && v.stakedFlat < MIN_VAULT_STAKE_FLAT,
                    }))
                    // Parmi les mineurs hors set : ceux qui n'étaient pas non plus dans le set de
                    // l'epoch précédente en sont à leur première epoch (ils entrent le prochain
                    // epoch s'ils finissent dans le top 33) ; les autres ont été exclus du set.
                    .map(v => ({ ...v, firstEpoch: !!v.notInSet && prevSet !== null && !prevSet.has(v.address) }));

                // Type Sol toujours en premier, puis sols décroissants, puis APY du vault
                // adossé — les slashés se classent normalement, seul leur badge les signale
                merged.sort((a, b) =>
                    (b.isSolsValidator - a.isSolsValidator) ||
                    (b.sols - a.sols) ||
                    ((b.apyBps ?? -1) - (a.apyBps ?? -1)));

                // Conserver les entrées pour le détail APY (bouton "?")
                AppState.validatorsByAddress = Object.fromEntries(merged.map(v => [v.address, v]));

                // total des sols qui comptent : ceux des membres du set (base du partage du reward)
                const totalScore = merged.reduce((sum, v) => sum + (v.notInSet ? 0 : v.sols), 0);
                const topValidator = merged.length > 0 ? Utils.formatHash(merged[0].address, 8) : 'N/A';

                // Update statistics
                totalValidatorsEl.textContent = Utils.formatNumber(merged.length);
                totalScoreEl.textContent = Utils.formatNumber(totalScore);
                topValidatorEl.textContent = topValidator;
                totalBurnedEl.textContent = Utils.formatNumber(burned) + ' AMA';

                // Render validators table
                this.renderValidatorsTable(merged);

            } catch (error) {
                console.error('Error loading validators:', error);
                container.innerHTML = `
                    <div class="card">
                        <div class="card-content">
                            <p>Error loading validators data. Please try again later.</p>
                        </div>
                    </div>
                `;
            }
        };

        // Load initial data
        await loadData();

        // Auto-refresh every 30 seconds
        AppState.validatorsInterval = setInterval(() => {
            if (AppState.currentPage === 'validators') {
                loadData();
            }
        }, 30000);
    },

    renderValidatorsTable(validators) {
        const container = document.getElementById('validatorsContainer');

        if (!validators || validators.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>No validators data available.</p>
                    </div>
                </div>
            `;
            return;
        }

        // base du pourcentage : seuls les sols des membres du set comptent pour le reward
        const totalScore = validators.reduce((sum, v) => sum + (v.notInSet ? 0 : v.sols), 0);
        const fmtAma = flat => (Number(flat) / 1e9).toLocaleString('en-US', { maximumFractionDigits: 0 });

        const html = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th style="width: 80px;">Rank</th>
                        <th>Validator Address</th>
                        <th style="width: 140px;">Type</th>
                        <th style="width: 130px;">Status</th>
                        <th style="width: 120px; text-align: right;">Sols</th>
                        <th style="width: 110px; text-align: right;">Percentage</th>
                        <th style="width: 150px; text-align: right;">Vault Stake</th>
                        <th style="width: 100px; text-align: right;">Vault APY</th>
                    </tr>
                </thead>
                <tbody>
                    ${validators.map((v, index) => {
                        // la couronne va au premier validateur dont les sols comptent (pas à un mineur hors set)
                        const crownIndex = validators.findIndex(x => !x.notInSet);
                        const percentage = totalScore > 0 ? ((v.sols / totalScore) * 100).toFixed(2) : '0.00';
                        const badges = [
                            v.isSolsValidator ? '<span class="vtype-badge vtype-sols">Sol</span>' : '',
                            v.isVaultValidator ? '<span class="vtype-badge vtype-vault">Vault</span>' : '',
                        ].join('');
                        // Statut vis-à-vis du set de l'epoch courante (colonne dédiée)
                        const status =
                            v.isSlashed ? '<span class="vtype-badge vtype-slashed" title="Removed from the validator set this epoch">Slashed</span>'
                            : v.firstEpoch ? '<span class="vtype-badge vtype-first" title="First epoch of mining: not in this epoch\'s validator set yet. Its sols are accepted but earn no reward; it joins the set next epoch if it ends in the top 33 solvers.">First epoch</span>'
                            : v.notInSet ? '<span class="vtype-badge vtype-notinset" title="Not in this epoch\'s validator set (it was in the previous epoch\'s set, then removed or excluded): its sols are accepted but not counted, and earn no reward">Not in set</span>'
                            : v.inValidatorSet ? '<span class="vtype-badge vtype-inset" title="In this epoch\'s validator set">In set</span>'
                            : '';
                        return `
                            <tr${v.notInSet ? ' style="opacity: 0.55;"' : ''}>
                                <td style="text-align: center;">
                                    ${index === crownIndex ? '<i class="fas fa-crown" style="color: gold;"></i>' : '#' + (index + 1)}
                                </td>
                                <td>
                                    <span onclick="BlockExplorer.viewAddress('${v.address}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">
                                        ${Utils.formatHash(v.address, 16)}
                                    </span>
                                </td>
                                <td>${badges}</td>
                                <td>${status}</td>
                                <td style="text-align: right; font-weight: 600;">
                                    ${v.sols > 0 ? Utils.formatNumber(v.sols) : '<span style="color: #666;">—</span>'}
                                </td>
                                <td style="text-align: right;">
                                    ${v.sols > 0 && !v.notInSet ? `${percentage}%` : '<span style="color: #666;">—</span>'}
                                </td>
                                <td style="text-align: right;">
                                    ${v.stakedFlat > 0n ? `${fmtAma(v.stakedFlat)} AMA` : '<span style="color: #666;">—</span>'}
                                </td>
                                <td style="text-align: right; font-weight: 600; color: #c4f82a;">
                                    ${v.apyBps !== null
                                        ? `${(v.apyBps / 100).toLocaleString('en-US', { maximumFractionDigits: 2 })}% <button class="help-btn" onclick="PageManager.showValidatorApyBreakdown('${v.address}')" aria-label="APY breakdown" title="Vaults backing this validator">?</button>`
                                        : '<span style="color: #666;">—</span>'}
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;

        container.innerHTML = html;
    },

    async loadPflopPage() {
        console.log('Loading PFLOPS page...');
        const chartContainer = document.getElementById('pflopschartContainer');
        const chartLoading = document.getElementById('chartLoading');
        const tpsChartContainer = document.getElementById('tpschartContainer');
        const tpsChartLoading = document.getElementById('tpsChartLoading');

        try {
            if (chartLoading) chartLoading.style.display = 'block';
            if (tpsChartLoading) tpsChartLoading.style.display = 'block';

            // Get PFLOPS data
            console.log('Fetching PFLOPS data...');
            const data = await API.getPflopData();
            console.log('PFLOPS data received:', data);
            const pflopData = data.data || [];
            console.log('PFLOPS data array:', pflopData.length, 'entries');

            if (pflopData.length === 0) {
                chartContainer.innerHTML = `
                    <div class="card">
                        <div class="card-content">
                            <p>No PFLOPS data available yet. The data collection script needs to run first.</p>
                            <p>Run: <code>node collect_pflops.js</code> to start collecting data.</p>
                        </div>
                    </div>
                `;
                tpsChartContainer.innerHTML = `
                    <div class="card">
                        <div class="card-content">
                            <p>No TPS data available yet.</p>
                        </div>
                    </div>
                `;
                return;
            }

            // Update statistics
            this.updatePflopStats(pflopData);

            // Initialize PFLOPS chart
            console.log('Initializing PFLOPS chart...');
            this.initPflopChart(pflopData);
            console.log('PFLOPS chart initialized');

            // Initialize TPS chart
            console.log('Initializing TPS chart...');
            this.initTpsChart(pflopData);
            console.log('TPS chart initialized');

            // Reset time filter buttons to default (24h)
            this.resetTimeFilters();

            // Initialize time filters
            this.initTimeFilters(pflopData);

            if (chartLoading) chartLoading.style.display = 'none';
            if (tpsChartLoading) tpsChartLoading.style.display = 'none';

        } catch (error) {
            console.error('Error loading PFLOPS page:', error);
            if (chartLoading) chartLoading.style.display = 'none';
            if (tpsChartLoading) tpsChartLoading.style.display = 'none';
            chartContainer.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>Error loading PFLOPS data. Please try again later.</p>
                    </div>
                </div>
            `;
            tpsChartContainer.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>Error loading TPS data. Please try again later.</p>
                    </div>
                </div>
            `;
        }
    },

    updatePflopStats(data) {
        console.log('Updating PFLOP stats with', data.length, 'entries');
        const currentPflops = document.getElementById('currentPflops');
        const avgPflops24h = document.getElementById('avgPflops24h');
        const peakPflops24h = document.getElementById('peakPflops24h');
        const currentTps = document.getElementById('currentTps');

        if (data.length === 0) return;

        // Current PFLOPS and TPS
        const latest = data[data.length - 1];
        console.log('Latest entry:', latest);
        currentPflops.textContent = latest.pflops.toFixed(2);
        currentTps.textContent = (latest.txs_per_sec || 0).toFixed(1);
        console.log('Set TPS to:', latest.txs_per_sec || 0);

        // Last 24h data
        const now = Date.now();
        const last24h = data.filter(entry => now - entry.timestamp <= 24 * 60 * 60 * 1000);

        if (last24h.length > 0) {
            const avg = last24h.reduce((sum, entry) => sum + entry.pflops, 0) / last24h.length;
            const peak = Math.max(...last24h.map(entry => entry.pflops));

            avgPflops24h.textContent = avg.toFixed(2);
            peakPflops24h.textContent = peak.toFixed(2);
        } else {
            avgPflops24h.textContent = '-';
            peakPflops24h.textContent = '-';
        }

    },

    initPflopChart(data) {
        console.log('initPflopChart called with data:', data.length, 'entries');
        const ctx = document.getElementById('pflopsChart').getContext('2d');

        // Store chart instance for later updates
        if (window.pflopChart && typeof window.pflopChart.destroy === 'function') {
            window.pflopChart.destroy();
        }

        console.log('Processing chart data...');
        const chartData = this.processChartData(data, '24h');
        console.log('Chart data processed:', chartData);

        // Store timestamps and heights for tooltips
        this.chartTimestamps = chartData.timestamps;
        this.chartHeights = chartData.heights;

        window.pflopChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: chartData.labels,
                datasets: [{
                    label: 'PFLOPS',
                    data: chartData.values,
                    borderColor: '#c4f82a',
                    backgroundColor: 'rgba(196, 248, 42, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(10, 10, 10, 0.92)',
                        titleColor: '#c4f82a',
                        bodyColor: '#ffffff',
                        borderColor: '#c4f82a',
                        borderWidth: 1,
                        callbacks: {
                            title: function(context) {
                                if (!context || !context[0]) return '';
                                const index = context[0].dataIndex;
                                if (PageManager.chartTimestamps && PageManager.chartTimestamps[index]) {
                                    const date = new Date(PageManager.chartTimestamps[index]);
                                    return date.toLocaleString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        second: '2-digit'
                                    });
                                }
                                return context[0].label || '';
                            },
                            label: function(context) {
                                if (!context) return '';
                                const index = context.dataIndex;
                                const pflops = `PFLOPS: ${context.parsed.y.toFixed(2)}`;
                                const height = PageManager.chartHeights && PageManager.chartHeights[index]
                                    ? `Block: ${PageManager.chartHeights[index].toLocaleString()}`
                                    : 'Block: N/A';
                                return [pflops, height];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a1a1aa',
                            maxTicksLimit: 8
                        }
                    },
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a1a1aa',
                            stepSize: 5,
                            callback: function(value) {
                                return value.toFixed(0);
                            }
                        },
                        // Ajuster l'échelle Y pour mieux voir les variations
                        min: function(context) {
                            const data = context.chart.data.datasets[0].data;
                            if (data && data.length > 0) {
                                // Les valeurs sont des nombres simples (pas des {x, y})
                                const values = data
                                    .map(point => (typeof point === 'number' ? point : point && point.y))
                                    .filter(v => Number.isFinite(v));
                                if (values.length === 0) return undefined;
                                const min = Math.min(...values);
                                const max = Math.max(...values);
                                const range = max - min;
                                // Les PFLOPS ne sont jamais négatifs : plancher à 0
                                return Math.max(0, range > 0.1 ? min - range * 0.1 : min - 0.1);
                            }
                            return undefined;
                        },
                        grace: '5%'
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    },

    initTpsChart(data) {
        console.log('initTpsChart called with data:', data.length, 'entries');
        const ctx = document.getElementById('tpsChart').getContext('2d');

        // Store chart instance for later updates
        if (window.tpsChart && typeof window.tpsChart.destroy === 'function') {
            window.tpsChart.destroy();
        }

        console.log('Processing TPS chart data...');
        const chartData = this.processTpsChartData(data, '24h');
        console.log('TPS chart data processed:', chartData);

        // Store timestamps and heights for tooltips (reuse same variables as PFLOPS)
        this.chartTimestamps = chartData.timestamps;
        this.chartHeights = chartData.heights;

        window.tpsChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: chartData.labels,
                datasets: [{
                    label: 'TPS',
                    data: chartData.values,
                    borderColor: 'rgb(255, 193, 7)',
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(10, 10, 10, 0.92)',
                        titleColor: 'rgb(255, 193, 7)',
                        bodyColor: '#ffffff',
                        borderColor: 'rgb(255, 193, 7)',
                        borderWidth: 1,
                        callbacks: {
                            title: function(context) {
                                if (!context || !context[0]) return '';
                                const index = context[0].dataIndex;
                                if (PageManager.chartTimestamps && PageManager.chartTimestamps[index]) {
                                    const date = new Date(PageManager.chartTimestamps[index]);
                                    return date.toLocaleString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        second: '2-digit'
                                    });
                                }
                                return context[0].label || '';
                            },
                            label: function(context) {
                                if (!context) return '';
                                const index = context.dataIndex;
                                const tps = `TPS: ${context.parsed.y.toFixed(1)}`;
                                const height = PageManager.chartHeights && PageManager.chartHeights[index]
                                    ? `Block: ${PageManager.chartHeights[index].toLocaleString()}`
                                    : 'Block: N/A';
                                return [tps, height];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a1a1aa',
                            maxTicksLimit: 8
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a1a1aa',
                            stepSize: 5,
                            callback: function(value) {
                                return value.toFixed(0);
                            }
                        },
                        grace: '10%'
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    },

    // Smooth data using moving average
    smoothData(values, windowSize = 5) {
        if (values.length < windowSize) return values;

        const smoothed = [];
        for (let i = 0; i < values.length; i++) {
            const start = Math.max(0, i - Math.floor(windowSize / 2));
            const end = Math.min(values.length, i + Math.ceil(windowSize / 2));
            const window = values.slice(start, end);
            const avg = window.reduce((sum, val) => sum + val, 0) / window.length;
            smoothed.push(avg);
        }
        return smoothed;
    },

    processChartData(data, period) {
        const now = Date.now();
        let filtered = data;

        // Filter by time period
        switch (period) {
            case '24h':
                filtered = data.filter(entry => now - entry.timestamp <= 24 * 60 * 60 * 1000);
                break;
            case '7d':
                filtered = data.filter(entry => now - entry.timestamp <= 7 * 24 * 60 * 60 * 1000);
                break;
            case '30d':
                filtered = data.filter(entry => now - entry.timestamp <= 30 * 24 * 60 * 60 * 1000);
                break;
            case '90d':
                filtered = data.filter(entry => now - entry.timestamp <= 90 * 24 * 60 * 60 * 1000);
                break;
            default:
                filtered = data.filter(entry => now - entry.timestamp <= 7 * 24 * 60 * 60 * 1000);
                break;
        }

        // Filter out outliers (PFLOPS > 165 are errors)
        const cleanData = filtered.map(entry => ({
            ...entry,
            pflops: entry.pflops > 165 ? null : entry.pflops
        })).filter(entry => entry.pflops !== null);

        // Adjust smoothing window based on period
        const smoothWindow = period === '30d' ? 30 : period === '90d' ? 50 : 10;

        return {
            labels: cleanData.map(entry => {
                const date = new Date(entry.timestamp);
                const now = new Date();
                const diffHours = (now - date) / (1000 * 60 * 60);

                if (diffHours < 24) {
                    return date.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                } else {
                    return date.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit'
                    });
                }
            }),
            values: this.smoothData(cleanData.map(entry => entry.pflops), smoothWindow),
            timestamps: cleanData.map(entry => entry.timestamp),
            heights: cleanData.map(entry => entry.height || null)
        };
    },

    processTpsChartData(data, period) {
        const now = Date.now();
        let filtered = data;

        // Filter by time period
        switch (period) {
            case '24h':
                filtered = data.filter(entry => now - entry.timestamp <= 24 * 60 * 60 * 1000);
                break;
            case '7d':
                filtered = data.filter(entry => now - entry.timestamp <= 7 * 24 * 60 * 60 * 1000);
                break;
            case '30d':
                filtered = data.filter(entry => now - entry.timestamp <= 30 * 24 * 60 * 60 * 1000);
                break;
            case '90d':
                filtered = data.filter(entry => now - entry.timestamp <= 90 * 24 * 60 * 60 * 1000);
                break;
            default:
                filtered = data.filter(entry => now - entry.timestamp <= 7 * 24 * 60 * 60 * 1000);
                break;
        }

        // Always use filtered data but ensure TPS values exist
        const chartEntries = filtered;

        // Adjust smoothing window based on period
        const smoothWindow = period === '30d' ? 30 : period === '90d' ? 50 : 10;

        return {
            labels: chartEntries.map(entry => {
                const date = new Date(entry.timestamp);
                const now = new Date();
                const diffHours = (now - date) / (1000 * 60 * 60);

                if (diffHours < 24) {
                    return date.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                } else {
                    return date.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit'
                    });
                }
            }),
            values: this.smoothData(chartEntries.map(entry => entry.txs_per_sec || 0), smoothWindow),
            timestamps: chartEntries.map(entry => entry.timestamp),
            heights: chartEntries.map(entry => entry.height || null)
        };
    },

    resetTimeFilters() {
        const filters = document.querySelectorAll('.time-filter');
        filters.forEach(filter => {
            filter.classList.remove('active');
            if (filter.dataset.period === '24h') {
                filter.classList.add('active');
            }
        });
    },

    initTimeFilters(data) {
        const filters = document.querySelectorAll('.time-filter');
        filters.forEach(filter => {
            filter.addEventListener('click', (e) => {
                // Update active filter
                filters.forEach(f => f.classList.remove('active'));
                e.target.classList.add('active');

                // Update both charts
                const period = e.target.dataset.period;
                console.log('Updating charts for period:', period);
                const pflopChartData = this.processChartData(data, period);
                const tpsChartData = this.processTpsChartData(data, period);

                console.log('PFLOP chart data:', pflopChartData);
                console.log('TPS chart data:', tpsChartData);

                // Update stored data for tooltips
                this.chartTimestamps = pflopChartData.timestamps;
                this.chartHeights = pflopChartData.heights;

                if (window.pflopChart && pflopChartData.labels.length > 0) {
                    window.pflopChart.data.labels = pflopChartData.labels;
                    window.pflopChart.data.datasets[0].data = pflopChartData.values;
                    window.pflopChart.update();
                } else {
                    console.log('PFLOP chart not updated - missing chart or data');
                }

                if (window.tpsChart && tpsChartData.labels.length > 0) {
                    window.tpsChart.data.labels = tpsChartData.labels;
                    window.tpsChart.data.datasets[0].data = tpsChartData.values;
                    window.tpsChart.update();
                } else {
                    console.log('TPS chart not updated - missing chart or data');
                }
            });
        });
    },

    async loadBlockPage(params) {
        if (!params || !params.blockNumber) {
            this.showPage('home');
            return;
        }

        const blockNumber = parseInt(params.blockNumber);
        if (isNaN(blockNumber)) {
            Utils.showToast('Invalid block number', 'error');
            this.showPage('home');
            return;
        }

        try {
            // Charger les données du bloc
            const blockData = await API.getBlocksByHeight(blockNumber);
            if (!blockData || !blockData.entries || blockData.entries.length === 0) {
                Utils.showToast('Block not found', 'error');
                this.showPage('home');
                return;
            }

            // Utiliser l'ancien système de modal mais pour cette page
            const block = blockData.entries[0];
            BlockExplorer.renderBlockModal(block);
            document.getElementById('modal').style.display = 'block';

        } catch (error) {
            console.error('Error loading block page:', error);
            Utils.showToast('Error loading block', 'error');
            this.showPage('home');
        }
    },

    async loadTransactionPage(params) {
        if (!params || !params.txHash) {
            this.showPage('home');
            return;
        }

        try {
            // Récupérer les données de la transaction depuis l'API
            const txData = await API.getTransaction(params.txHash);
            if (!txData) {
                Utils.showToast('Transaction not found', 'error');
                this.showPage('home');
                return;
            }

            // Utiliser le système de modal existant pour les transactions
            SearchManager.showTransactionModal(txData);
        } catch (error) {
            console.error('Error loading transaction page:', error);
            Utils.showToast('Error loading transaction', 'error');
            this.showPage('home');
        }
    },

    renderBlockDetails(block, container) {
        const html = `
            <div class="card">
                <div class="card-header">
                    <h2><i class="fas fa-cube"></i> Block Information</h2>
                </div>
                <div class="card-content">
                    <div class="block-details">
                        <div class="detail-row">
                            <span class="label">Height:</span>
                            <span class="value">${block.header.height}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Hash:</span>
                            <span class="value hash">${block.hash}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Previous Hash:</span>
                            <span class="value hash">${block.header.previous_hash}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Slot:</span>
                            <span class="value">${block.header.slot}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Timestamp:</span>
                            <span class="value">${new Date(block.header.timestamp * 1000).toLocaleString()}</span>
                        </div>
                        <div class="detail-row">
                            <span class="label">Transactions:</span>
                            <span class="value">${block.tx_count || 0}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML = html;
    },

    async loadAddressPage() {
        const address = AppState.currentAddress;
        if (!address) {
            PageManager.showPage('home');
            return;
        }

        // Mettre à jour le titre et afficher le lien de navigation
        document.getElementById('addressTitle').textContent = Utils.formatHash(address, 16);
        document.querySelector('.nav-link[data-page="address"]').style.display = 'block';
        document.querySelector('.nav-link[data-page="address"]').textContent = Utils.formatHash(address, 8);

        // Initialiser les event listeners
        this.initAddressPageEvents(address);

        try {
            // Charger les balances (tous les symboles, zéro inclus)
            this.renderAddressBalances(await this.fetchAddressBalances(address));
            this.loadAddressVesting(address);
            this.loadAddressValidatorStatus(address);

            // Charger les transactions
            await this.loadAddressTransactions(address, 'all', 50);

        } catch (error) {
            console.error('Error loading address page:', error);
            Utils.showToast('Error loading address data', 'error');
        }
    },

    // Statut de validateur d'une adresse pour l'epoch courant : même logique que la page
    // Validators (set courant, retirés via mask_active, set de l'epoch précédente).
    // Renvoie null si l'adresse n'a aucun rôle de validateur/mineur dans l'epoch.
    async fetchAddressValidatorStatus(address) {
        const statsData = await API.getStats();
        const stats = statsData?.stats || {};
        const epoch = Math.floor((stats.height || 0) / 100000);
        const sv = (stats.validators || {})[address] || null;
        const prefixOf = e => 'bic:epoch:validators:height:' + String(Math.max(e, 0) * 100000).padStart(12, '0').slice(0, 7);
        const readSets = async (e) => {
            const bin = await API.getContractPrefix(prefixOf(e));
            return Vecpak.decodePrefixListing(bin)
                .map(({ key, value }) => ({ h: new TextDecoder().decode(key), set: setActive(Vecpak.decodeTerm(value, { o: 0 })) }))
                .sort((a, b) => (a.h < b.h ? -1 : 1));
        };
        const [cur, prev] = await Promise.all([readSets(epoch).catch(() => []), readSets(epoch - 1).catch(() => null)]);

        const sols = Number(sv?.sols || 0);
        const stakedFlat = BigInt(sv?.staked_flat || 0);
        const inSet = !!sv?.in_validator_set;
        const current = cur.length ? new Set(cur[cur.length - 1].set) : new Set();
        const slashed = cur.length > 1 && cur[0].set.includes(address) && !current.has(address);
        const wasInPrev = prev && prev.length ? prev[0].set.includes(address) : null;
        const minStake = 1000000000000000n; // 1M AMA
        const notInSet = sols > 0 && !inSet && !slashed && stakedFlat < minStake;
        let state = null;
        if (slashed) state = 'slashed';
        else if (notInSet) state = (wasInPrev === false) ? 'first' : 'notinset';
        else if (inSet) state = 'inset';
        return state ? { state, epoch, sols } : null;
    },

    async loadAddressValidatorStatus(address) {
        const card = document.getElementById('addressValidatorCard');
        const box = document.getElementById('addressValidator');
        if (!card || !box) return;
        try {
            const st = await this.fetchAddressValidatorStatus(address);
            if (!st) { card.style.display = 'none'; return; }
            const n = Utils.formatNumber(st.sols);
            const view = {
                slashed: ['<span class="vtype-badge vtype-slashed">Slashed</span>',
                    `Removed from the validator set during epoch ${st.epoch}.`],
                first: ['<span class="vtype-badge vtype-first">First epoch</span>',
                    `First epoch of mining: its ${n} sols this epoch are accepted but earn no reward. It joins the validator set next epoch if it ends in the top 33 solvers.`],
                notinset: ['<span class="vtype-badge vtype-notinset">Not in set</span>',
                    `Not in the validator set of epoch ${st.epoch}: its ${n} sols are accepted but not counted and earn no reward.`],
                inset: ['<span class="vtype-badge vtype-inset">In set</span>',
                    `In the validator set of epoch ${st.epoch}` + (st.sols > 0 ? `, with ${n} sols this epoch.` : '.')],
            }[st.state];
            box.innerHTML = `<div>${view[0]}</div><p style="margin: 0.6rem 0 0; color: #a1a1aa;">${view[1]}</p>`;
            card.style.display = '';
        } catch (e) {
            console.warn('Validator status unavailable:', e);
            card.style.display = 'none';
        }
    },

    initAddressPageEvents(address) {
        // Bouton copier adresse
        document.getElementById('copyAddressBtn').onclick = () => {
            Utils.copyToClipboard(address);
        };

        // Bouton refresh
        document.getElementById('refreshAddressBtn').onclick = async () => {
            try {
                // Reset cursor and reload all address data
                AppState.currentAddressData.cursor = null;
                AppState.currentAddressData.transactions = [];

                const typeFilter = document.getElementById('txTypeFilter');
                const limitFilter = document.getElementById('txLimitFilter');

                // Recharger les balances (tous les symboles, zéro inclus)
                this.renderAddressBalances(await this.fetchAddressBalances(address));
                this.loadAddressVesting(address);
                this.loadAddressValidatorStatus(address);

                // Reload transactions
                await this.loadAddressTransactions(address, typeFilter.value, parseInt(limitFilter.value));

                Utils.showToast('Address data refreshed', 'success');
            } catch (error) {
                console.error('Error refreshing address data:', error);
                Utils.showToast('Error refreshing data', 'error');
            }
        };

        // Filtres de transactions
        const typeFilter = document.getElementById('txTypeFilter');
        const limitFilter = document.getElementById('txLimitFilter');

        typeFilter.onchange = () => {
            this.loadAddressTransactions(address, typeFilter.value, parseInt(limitFilter.value));
        };

        limitFilter.onchange = () => {
            this.loadAddressTransactions(address, typeFilter.value, parseInt(limitFilter.value));
        };

        // Bouton charger plus
        document.getElementById('loadMoreTxBtn').onclick = () => {
            this.loadMoreTransactions(address);
        };
    },

    // AMA d'abord, PRIME ensuite, le reste par ordre alphabétique tant qu'aucune
    // priorité n'est assignée
    SYMBOL_PRIORITY: { AMA: 0, PRIME: 1 },

    async fetchAddressBalances(address) {
        let balances = [];
        try {
            const balanceData = await API.getAllBalances(address);
            balances = balanceData.balances || [];
        } catch (balanceError) {
            console.warn('balance_all failed, trying balance for AMA:', balanceError);
            try {
                const amaBalance = await API.getBalance(address, 'AMA');
                if (amaBalance && amaBalance.balance) {
                    balances = [amaBalance.balance];
                }
            } catch (fallbackError) {
                console.error('All balance APIs failed:', fallbackError);
            }
        }

        // Les soldes à zéro sont masqués ; AMA (coin natif) reste toujours affiché
        balances = balances.filter(b => b.symbol === 'AMA' || (b.flat || b.float) > 0);
        if (!balances.some(b => b.symbol === 'AMA')) {
            balances.push({ symbol: 'AMA', flat: 0, float: 0 });
        }

        const prio = s => this.SYMBOL_PRIORITY[s] ?? 100;
        balances.sort((a, b) => (prio(a.symbol) - prio(b.symbol)) || a.symbol.localeCompare(b.symbol));
        return balances;
    },

    // Vesting vaults of one wallet (type "vest", node v1.6.7): read straight from
    // the contract state with the owner's own key prefix, so only its vaults load.
    async loadAddressVesting(address) {
        const card = document.getElementById('addressVestingCard');
        const container = document.getElementById('addressVesting');
        if (!card || !container) return;
        try {
            if (!AppState.stats) {
                const statsData = await API.getStats();
                if (statsData.stats) AppState.stats = statsData.stats;
            }
            const td = new TextDecoder();
            const epoch = Math.floor((AppState.stats?.height || 0) / 100000);
            const vaults = (await this.readWalletVaults(address))
                .filter(({ v }) => v.type && td.decode(v.type) === 'vest')
                .map(({ key, v }) => {
                    const amount = BigInt(v.amount || 0n) + BigInt(v.accrued || 0n);
                    const claimed = BigInt(v.claimed || 0n);
                    const start = Number(v.mature_epoch);
                    const end = Number(v.vest_end_epoch);
                    let vested = 0n;
                    if (epoch >= end) vested = amount;
                    else if (epoch > start && end > start) vested = amount * BigInt(epoch - start) / BigInt(end - start);
                    return { index: parseInt(key.replace(/^:/, ''), 10), amount, claimed, vested, start, end };
                })
                .sort((a, b) => a.index - b.index);

            if (vaults.length === 0) {
                card.style.display = 'none';
                return;
            }

            const fmt = f => (Number(f) / 1e9).toLocaleString('en-US', { maximumFractionDigits: 2 });
            const months = e => Math.max(0, Math.round(e / 51.84)); // 1.728 epochs a day x 30 days
            const total = vaults.reduce((s, x) => s + x.amount - x.claimed, 0n);
            const claimable = vaults.reduce((s, x) => s + (x.vested > x.claimed ? x.vested - x.claimed : 0n), 0n);
            const first = Math.min(...vaults.map(x => x.start));

            const row = (label, value) => `<div class="stat-row"><span>${label}</span><span>${value}</span></div>`;
            container.innerHTML = [
                row('Locked', `<strong>${fmt(total)} AMA</strong>`),
                row('Claimable now', `${fmt(claimable)} AMA`),
                row('Unlocking starts', `epoch ${first} · in about ${months(first - epoch)} months`),
                ...vaults.map(x => row(
                    `Vault #${x.index}`,
                    x.end > x.start ? `${fmt(x.amount)} AMA · monthly over ${months(x.end - x.start)} months` : `${fmt(x.amount)} AMA · unlocks in full`
                )),
            ].join('');
            card.style.display = '';
        } catch (error) {
            console.warn('vesting vaults failed:', error);
            card.style.display = 'none';
        }
    },

    renderAddressBalances(balances) {
        const container = document.getElementById('addressBalances');

        if (!balances || balances.length === 0) {
            container.innerHTML = '<div class="text-secondary">No balances available</div>';
            return;
        }

        const html = balances.map(balance => `
            <div class="balance-item">
                <div class="balance-symbol">${balance.symbol}</div>
                <div class="balance-amount text-primary">${balance.float}</div>
            </div>
        `).join('');

        container.innerHTML = html;
    },

    renderRichlistTable(richlist) {
        const container = document.getElementById('richlistContainer');

        if (!richlist || richlist.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <div class="card-content">
                        <p>No rich list data available</p>
                    </div>
                </div>
            `;
            return;
        }

        const tableHtml = `
            <div class="richlist-table">
                <div class="table-header">
                    <div class="rank-col">Rank</div>
                    <div class="address-col">Address</div>
                    <div class="balance-col">Balance</div>
                    <div class="percentage-col">Percentage</div>
                </div>
                <div class="table-body">
                    ${richlist.map((entry, index) => {
                        const balance = parseFloat(entry.float);
                        const totalSupply = richlist.reduce((sum, item) => sum + parseFloat(item.float), 0);
                        const percentage = totalSupply > 0 ? ((balance / totalSupply) * 100).toFixed(4) : 0;

                        return `
                            <div class="table-row" onclick="BlockExplorer.viewAddress('${entry.pk}')">
                                <div class="rank-col">
                                    <span class="rank-badge">#${index + 1}</span>
                                </div>
                                <div class="address-col">
                                    <span class="address-link">${Utils.formatHash(entry.pk, 12)}</span>
                                    ${TREASURY_WALLETS.includes(entry.pk) ? '<span class="team-badge">Treasury</span>' : ECOSYSTEM_WALLETS.includes(entry.pk) ? '<span class="team-badge">Ecosystem</span>' : ''}
                                </div>
                                <div class="balance-col">
                                    <span class="balance-amount">${Math.floor(balance).toLocaleString('en-US')} AMA</span>
                                </div>
                                <div class="percentage-col">
                                    <span class="percentage-amount">${percentage}%</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;

        container.innerHTML = tableHtml;
    },

    async loadAddressTransactions(address, type = 'all', limit = 50) {
        const container = document.getElementById('addressTransactions');
        container.innerHTML = '<div class="loading">Chargement des transactions...</div>';

        try {
            const filters = { limit, offset: 0, sort: 'desc' };

            let transactionsData;
            if (type === 'sent') {
                transactionsData = await API.getAddressTransactions(address, { ...filters, type: 'sent' });
            } else if (type === 'recv') {
                transactionsData = await API.getAddressTransactions(address, { ...filters, type: 'recv' });
            } else {
                transactionsData = await API.getAddressTransactions(address, filters);
            }

            AppState.currentAddressData.transactions = transactionsData.txs || [];
            AppState.currentAddressData.cursor = transactionsData.cursor;

            this.renderAddressTransactions(AppState.currentAddressData.transactions);
            this.updateTransactionStats(AppState.currentAddressData.transactions);

            // Afficher le bouton "charger plus" s'il y a plus de données
            const loadMoreBtn = document.getElementById('loadMoreTxBtn');
            loadMoreBtn.style.display = transactionsData.cursor ? 'block' : 'none';

        } catch (error) {
            console.error('Error loading transactions:', error);
            container.innerHTML = '<div class="text-secondary">Error loading transactions</div>';
        }
    },

    renderAddressTransactions(transactions) {
        const container = document.getElementById('addressTransactions');

        if (!transactions || transactions.length === 0) {
            container.innerHTML = '<div class="text-secondary">No transactions found</div>';
            return;
        }

        const html = transactions.filter(tx => tx.tx && tx.tx.action).map(tx => {
            const action = tx.tx.action;
            const isTransfer = action.contract === 'Coin' && action.function === 'transfer';
            const txType = tx.metadata?.tx_event || 'unknown';

            // Extraire et formater le statut (supports both old and new format)
            const status = Utils.getTransactionStatus(tx.receipt || tx.result);
            const txStatus = status.statusMessage;
            const isSuccess = status.isSuccess;

            const formatStatus = (status) => {
                if (status === 'ok' || status === ':ok') return 'OK';
                return status
                    .replace(/^:/, '')
                    .split('_')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ');
            };

            const statusText = formatStatus(txStatus);
            const statusBadge = `<span style="
                display: inline-block;
                padding: 0.15rem 0.4rem;
                border-radius: 8px;
                font-size: 0.7rem;
                font-weight: bold;
                background: transparent;
                color: ${isSuccess ? '#32cd32' : '#ff6347'};
                margin-left: 0.3rem;
            ">${statusText}</span>`;

            // Badge de finalisation
            let finalizationBadge = '';
            if (tx.metadata && tx.metadata.status) {
                const isFinalized = tx.metadata.status === 'finalized';
                finalizationBadge = `<span style="
                    display: inline-block;
                    padding: 0.15rem 0.4rem;
                    border-radius: 8px;
                    font-size: 0.65rem;
                    font-weight: bold;
                    background: transparent;
                    color: ${isFinalized ? '#0096ff' : '#ffc107'};
                    margin-left: 0.2rem;
                " title="${isFinalized ? 'Finalized' : 'Committed'}"><i class="fas fa-${isFinalized ? 'lock' : 'clock'}"></i></span>`;
            }

            let amount = '';
            if (isTransfer && action.args.length >= 2) {
                const amountValue = action.args[1];
                const symbol = action.args[2] || 'AMA';
                amount = `${parseFloat(amountValue) / 1e9} ${symbol}`;
            }

            return `
                <div class="transaction-item" onclick="SearchManager.showTransactionFromHash('${tx.hash}')">
                    <div class="tx-main-info">
                        <div class="tx-hash">${Utils.formatHash(tx.hash, 16)}</div>
                        <div style="display: flex; flex-direction: column; gap: 0.25rem; align-items: flex-start;">
                            <span class="tx-type ${txType}" style="display: inline-block; width: auto;">${txType === 'sent' ? 'Sent' : txType === 'recv' ? 'Received' : 'Transaction'}</span>
                            ${tx.metadata?.entry_slot ? `<span style="font-size: 0.8em; color: #a1a1aa;">${
                                (tx.tx && tx.tx.nonce) ?
                                    new Date(tx.tx.nonce / 1000000).toLocaleString('fr-FR', {
                                        day: '2-digit',
                                        month: '2-digit',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        second: '2-digit'
                                    }) :
                                    tx.tx.nonce ?
                                    new Date(tx.tx.nonce / 1000000).toLocaleString('fr-FR', {
                                        day: '2-digit',
                                        month: '2-digit',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        second: '2-digit'
                                    }) :
                                    Utils.formatSlotToDateTime(tx.metadata.entry_slot)
                            }</span>` : ''}
                        </div>
                    </div>
                    <div class="tx-details">
                        <div class="tx-function">${action.function} ${statusBadge}${finalizationBadge}</div>
                        <div class="tx-contract">${Utils.formatHash(action.contract, 8)}</div>
                    </div>
                    <div class="tx-meta">
                        ${amount ? `<div class="tx-amount">${amount}</div>` : ''}
                        <div class="tx-time">${tx.tx?.nonce !== undefined ? new Date(tx.tx.nonce / 1000000).toLocaleString() : '-'}</div>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = html;
    },

    updateTransactionStats(transactions) {
        const sentCount = transactions.filter(tx => tx.metadata?.tx_event === 'sent').length;
        const recvCount = transactions.filter(tx => tx.metadata?.tx_event === 'recv').length;
        const totalCount = transactions.length;

        document.getElementById('sentTxCount').textContent = sentCount;
        document.getElementById('receivedTxCount').textContent = recvCount;
        document.getElementById('totalTxCount').textContent = totalCount;
    },

    async loadMoreTransactions(address) {
        if (!AppState.currentAddressData.cursor) return;

        try {
            const typeFilter = document.getElementById('txTypeFilter').value;
            const limitFilter = parseInt(document.getElementById('txLimitFilter').value);

            const filters = {
                limit: limitFilter,
                offset: AppState.currentAddressData.transactions.length,
                sort: 'desc',
                cursor: AppState.currentAddressData.cursor
            };

            let transactionsData;
            if (typeFilter === 'sent') {
                transactionsData = await API.getAddressTransactions(address, { ...filters, type: 'sent' });
            } else if (typeFilter === 'recv') {
                transactionsData = await API.getAddressTransactions(address, { ...filters, type: 'recv' });
            } else {
                transactionsData = await API.getAddressTransactions(address, filters);
            }

            // Ajouter les nouvelles transactions
            AppState.currentAddressData.transactions.push(...(transactionsData.txs || []));
            AppState.currentAddressData.cursor = transactionsData.cursor;

            this.renderAddressTransactions(AppState.currentAddressData.transactions);
            this.updateTransactionStats(AppState.currentAddressData.transactions);

            // Cacher le bouton s'il n'y a plus de données
            const loadMoreBtn = document.getElementById('loadMoreTxBtn');
            loadMoreBtn.style.display = transactionsData.cursor ? 'block' : 'none';

        } catch (error) {
            console.error('Error loading more transactions:', error);
            Utils.showToast('Error loading', 'error');
        }
    }
};

// Explorateur de blocks
const BlockExplorer = {
    showBlockDetailsFromData(blockIndex) {
        const blocks = AppState.latestBlocks || [];
        const block = blocks[parseInt(blockIndex)];

        if (block) {
            this.renderBlockModal(block);
        } else {
            Utils.showToast('Block data not available', 'error');
        }
    },

    async showBlockDetails(blockHash) {
        try {
            const blockData = await API.getBlock(blockHash);
            if (blockData.entry) {
                this.renderBlockModal(blockData.entry);
            }
        } catch (error) {
            Utils.showToast('Error loading block', 'error');
        }
    },

    async renderBlockModal(block) {
        const modalBody = document.getElementById('modalBody');

        // Affichage initial des informations du bloc
        let html = `
            <h2>Block #${block.header.height} Details</h2>
            <div style="margin: 2rem 0;">
                <div style="display: grid; gap: 1rem;">
                    <div><strong>Hash:</strong> <span onclick="Utils.copyToClipboard('${block.hash}')" style="cursor: pointer; color: #c4f82a;">${block.hash}</span></div>
                    <div><strong>Height:</strong> ${block.header.height}</div>
                    <div><strong>Slot:</strong> ${block.header.slot}</div>
                    <div><strong>Previous Slot:</strong> ${block.header.prev_slot}</div>
                    <div><strong>Previous Hash:</strong> ${Utils.formatHash(block.header.prev_hash, 16)}</div>
                    <div><strong>Signer:</strong> ${Utils.formatHash(block.header.signer, 12)}</div>
                    <div><strong>Transaction Count:</strong> ${block.tx_count || 0}</div>
                    ${block.consensus ? `<div><strong>Consensus Score:</strong> ${block.consensus.score}</div>` : ''}
                </div>
            </div>
        `;

        // Si le bloc contient des transactions, les afficher
        if (block.tx_count && block.tx_count > 0) {
            html += `
                <div style="margin-top: 2rem;">
                    <h3>Transactions (${block.tx_count})</h3>
                    <div id="blockTransactionsList" style="margin-top: 1rem;">
                        <div class="loading">Loading transactions...</div>
                    </div>
                </div>
            `;
        }

        modalBody.innerHTML = html;
        document.getElementById('modal').style.display = 'block';

        // Charger les transactions si le bloc en contient
        if (block.tx_count && block.tx_count > 0) {
            this.loadBlockTransactions(block.hash);
        }
    },

    async loadBlockTransactions(blockHash) {
        try {
            const transactionsContainer = document.getElementById('blockTransactionsList');
            const txsData = await API.getTransactionsByEntry(blockHash);

            if (txsData.txs && txsData.txs.length > 0) {
                // Charger les détails complets (avec result) pour toutes les transactions en parallèle
                const detailPromises = txsData.txs.map(tx =>
                    API.getTransaction(tx.hash).catch(() => tx) // Fallback sur la transaction sans détails
                );
                const txsWithDetails = await Promise.all(detailPromises);

                this.renderBlockTransactions(txsWithDetails, transactionsContainer);
            } else {
                transactionsContainer.innerHTML = '<div class="text-secondary">No transactions found in this block</div>';
            }
        } catch (error) {
            console.error('Error loading block transactions:', error);
            const transactionsContainer = document.getElementById('blockTransactionsList');
            if (transactionsContainer) {
                transactionsContainer.innerHTML = '<div class="text-secondary">Error loading transactions</div>';
            }
        }
    },

    renderBlockTransactions(transactions, container) {
        const html = transactions.filter(tx => tx.tx && tx.tx.action).map((tx, index) => {
            const action = tx.tx.action;
            const isTransfer = action.contract === 'Coin' && action.function === 'transfer';

            // Extraire et formater le statut (supports both old and new format)
            const status = Utils.getTransactionStatus(tx.receipt || tx.result);
            const txStatus = status.statusMessage;
            const isSuccess = status.isSuccess;

            const formatStatus = (status) => {
                if (status === 'ok' || status === ':ok') return 'OK';
                return status
                    .replace(/^:/, '')
                    .split('_')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ');
            };

            const statusText = formatStatus(txStatus);
            const statusBadge = `<span style="
                display: inline-block;
                padding: 0.2rem 0.5rem;
                border-radius: 8px;
                font-size: 0.75rem;
                font-weight: bold;
                background: transparent;
                color: ${isSuccess ? '#32cd32' : '#ff6347'};
                margin-left: 0.5rem;
            ">${statusText}</span>`;

            // Badge de finalisation pour modal de bloc
            let finalizationBadge = '';
            if (tx.metadata && tx.metadata.status) {
                const isFinalized = tx.metadata.status === 'finalized';
                finalizationBadge = `<span style="
                    display: inline-block;
                    padding: 0.2rem 0.5rem;
                    border-radius: 8px;
                    font-size: 0.7rem;
                    font-weight: bold;
                    background: transparent;
                    color: ${isFinalized ? '#0096ff' : '#ffc107'};
                    margin-left: 0.3rem;
                " title="${isFinalized ? 'Finalized' : 'Committed'}"><i class="fas fa-${isFinalized ? 'lock' : 'clock'}"></i></span>`;
            }

            let amount = '';
            let recipient = '';

            if (isTransfer && action.args.length >= 2) {
                try {
                    const amountValue = action.args[1];
                    const symbol = action.args[2] || 'AMA';
                    amount = `${parseFloat(amountValue) / 1e9} ${symbol}`;
                    recipient = action.args[0] ? Utils.formatHash(action.args[0], 12) : '';
                } catch (e) {
                    amount = `${action.args[1]} ${action.args[2] || 'AMA'}`;
                }
            }

            return `
                <div class="transaction-item-modal" onclick="SearchManager.showTransactionFromHash('${tx.hash}')" style="
                    padding: 1rem;
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 8px;
                    margin-bottom: 0.5rem;
                    cursor: pointer;
                    transition: background-color 0.2s;
                    display: grid;
                    grid-template-columns: 1fr auto;
                    gap: 1rem;
                    align-items: center;
                " onmouseover="this.style.backgroundColor='rgba(196, 248, 42, 0.1)'" onmouseout="this.style.backgroundColor='transparent'">
                    <div>
                        <div style="font-weight: bold; color: #c4f82a; margin-bottom: 0.5rem;">
                            #${index + 1}: ${Utils.formatHash(tx.hash, 16)}
                        </div>
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 0.5rem; font-size: 0.9em;">
                            <div><strong>Function:</strong></div>
                            <div>${action.function} ${statusBadge}${finalizationBadge}</div>
                            <div><strong>Contract:</strong></div>
                            <div>${action.contract}</div>
                            ${isTransfer ?
                                `<div><strong>From:</strong></div><div><span onclick="BlockExplorer.viewAddress('${tx.tx.signer}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">${Utils.formatHash(tx.tx.signer, 12)}</span></div>
                                 ${recipient ? `<div><strong>To:</strong></div><div><span onclick="BlockExplorer.viewAddress('${recipient}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">${Utils.formatHash(recipient, 12)}</span></div>` : ''}` :
                                `<div><strong>Signer:</strong></div><div><span onclick="BlockExplorer.viewAddress('${tx.tx.signer}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">${Utils.formatHash(tx.tx.signer, 12)}</span></div>`
                            }
                        </div>
                    </div>
                    <div style="text-align: right;">
                        ${amount ? `<div style="font-weight: bold; color: #c4f82a; font-size: 1.1em;">${amount}</div>` : ''}
                        <div style="font-size: 0.9em; color: #a1a1aa;">Nonce: ${tx.tx.nonce}</div>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = html;
    },

    viewAddress(address) {
        // Fonction pour naviguer vers la page d'une adresse
        AppState.currentAddress = address;
        document.getElementById('modal').style.display = 'none';
        PageManager.showPage('address', true, { address: address });
    }
};

// Recherche
const SearchManager = {
    recentSearches: [],
    maxRecentSearches: 10,

    init() {
        this.loadRecentSearches();

        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');

        searchBtn.addEventListener('click', () => {
            this.performSearch(searchInput.value);
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch(searchInput.value);
            }
        });

        // Ajouter les événements pour l'historique de recherche
        this.initSearchHistory(searchInput);

        // Recherche de block par hauteur
        const blockHeightInput = document.getElementById('blockHeightInput');
        const searchBlockBtn = document.getElementById('searchBlockBtn');

        if (searchBlockBtn) {
            searchBlockBtn.addEventListener('click', () => {
                const height = parseInt(blockHeightInput.value);
                if (height >= 0) {
                    this.searchBlockByHeight(height);
                }
            });
        }

        // Recherche de transaction par hash
        const txHashInput = document.getElementById('txHashInput');
        const searchTxBtn = document.getElementById('searchTxBtn');

        if (searchTxBtn) {
            searchTxBtn.addEventListener('click', () => {
                const txHash = txHashInput.value.trim();
                if (txHash) {
                    this.searchTransactionByHash(txHash);
                }
            });
        }

        // Recherche par Entrée sur les inputs
        if (blockHeightInput) {
            blockHeightInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const height = parseInt(blockHeightInput.value);
                    if (height >= 0) {
                        this.searchBlockByHeight(height);
                    }
                }
            });
        }

        if (txHashInput) {
            txHashInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const txHash = txHashInput.value.trim();
                    if (txHash) {
                        this.searchTransactionByHash(txHash);
                    }
                }
            });
        }

        // Rich List filter dropdown
        const richlistLimit = document.getElementById('richlistLimit');
        if (richlistLimit) {
            richlistLimit.addEventListener('change', () => {
                if (AppState.currentPage === 'richlist') {
                    PageManager.loadRichlistPage();
                }
            });
        }
    },

    loadRecentSearches() {
        try {
            const stored = localStorage.getItem('amadeus_recent_searches');
            if (stored) {
                this.recentSearches = JSON.parse(stored);
            }
        } catch (error) {
            console.error('Error loading recent searches:', error);
            this.recentSearches = [];
        }
    },

    saveRecentSearches() {
        try {
            localStorage.setItem('amadeus_recent_searches', JSON.stringify(this.recentSearches));
        } catch (error) {
            console.error('Error saving recent searches:', error);
        }
    },

    addToRecentSearches(query) {
        const trimmedQuery = query.trim();
        if (!trimmedQuery) return;

        // Supprimer la recherche si elle existe déjà
        this.recentSearches = this.recentSearches.filter(search => search.query !== trimmedQuery);

        // Ajouter la nouvelle recherche en première position
        this.recentSearches.unshift({
            query: trimmedQuery,
            timestamp: Date.now(),
            type: this.detectSearchType(trimmedQuery)
        });

        // Limiter le nombre de recherches récentes
        if (this.recentSearches.length > this.maxRecentSearches) {
            this.recentSearches = this.recentSearches.slice(0, this.maxRecentSearches);
        }

        this.saveRecentSearches();
    },

    detectSearchType(query) {
        // Check address length first (before checking if it's only digits)
        if (query.length === 98 || query.length === 48 || query.length === 47 || query.length === 66) {
            return 'address';
        } else if (query.length === 64 || query.length === 44) {
            return 'hash';
        } else if (/^\d+$/.test(query)) {
            return 'block';
        }
        return 'unknown';
    },

    initSearchHistory(searchInput) {
        // Créer le dropdown pour l'historique
        const searchContainer = searchInput.parentElement;
        const dropdown = document.createElement('div');
        dropdown.id = 'searchHistoryDropdown';
        dropdown.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(10, 10, 10, 0.92);
            border: 1px solid rgba(196, 248, 42, 0.3);
            border-radius: 8px;
            max-height: 300px;
            overflow-y: auto;
            z-index: 1000;
            display: none;
            margin-top: 4px;
            backdrop-filter: blur(10px);
        `;
        searchContainer.style.position = 'relative';
        searchContainer.appendChild(dropdown);

        // Events pour afficher/cacher l'historique
        searchInput.addEventListener('focus', () => {
            this.showSearchHistory(dropdown);
        });

        searchInput.addEventListener('input', () => {
            if (searchInput.value.trim()) {
                this.hideSearchHistory(dropdown);
            } else {
                this.showSearchHistory(dropdown);
            }
        });

        // Cacher quand on clique ailleurs
        document.addEventListener('click', (e) => {
            if (!searchContainer.contains(e.target)) {
                this.hideSearchHistory(dropdown);
            }
        });
    },

    showSearchHistory(dropdown) {
        if (this.recentSearches.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        const html = this.recentSearches.map((search, index) => {
            const typeIcon = {
                'block': 'fas fa-cube',
                'hash': 'fas fa-hashtag',
                'address': 'fas fa-wallet',
                'unknown': 'fas fa-search'
            }[search.type];

            const timeAgo = this.getTimeAgo(search.timestamp);

            return `
                <div class="search-history-item" onclick="SearchManager.selectRecentSearch('${search.query.replace(/'/g, "\\'")}')"
                     style="padding: 0.75rem 1rem; cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; gap: 0.75rem; transition: background-color 0.2s;"
                     onmouseover="this.style.backgroundColor='rgba(196, 248, 42, 0.1)'"
                     onmouseout="this.style.backgroundColor='transparent'">
                    <i class="${typeIcon}" style="color: #c4f82a; width: 16px;"></i>
                    <div style="flex: 1;">
                        <div style="font-size: 0.9em; color: #ffffff;">${Utils.formatHash(search.query, 20)}</div>
                        <div style="font-size: 0.75em; color: #a1a1aa;">${timeAgo}</div>
                    </div>
                    <i class="fas fa-times" onclick="event.stopPropagation(); SearchManager.removeRecentSearch(${index})"
                       style="color: #666; font-size: 0.8em; padding: 4px; cursor: pointer;"
                       title="Supprimer"></i>
                </div>
            `;
        }).join('');

        dropdown.innerHTML = `
            <div style="padding: 0.5rem 1rem; font-size: 0.8em; color: #a1a1aa; border-bottom: 1px solid rgba(255,255,255,0.1);">
                <i class="fas fa-history"></i> Recherches récentes
            </div>
            ${html}
            <div style="padding: 0.5rem 1rem; text-align: center; border-top: 1px solid rgba(255,255,255,0.1);">
                <button onclick="SearchManager.clearRecentSearches()" style="background: none; border: none; color: #a1a1aa; cursor: pointer; font-size: 0.8em;">
                    <i class="fas fa-trash"></i> Effacer tout
                </button>
            </div>
        `;

        dropdown.style.display = 'block';
    },

    hideSearchHistory(dropdown) {
        dropdown.style.display = 'none';
    },

    selectRecentSearch(query) {
        const searchInput = document.getElementById('searchInput');
        searchInput.value = query;
        this.hideSearchHistory(document.getElementById('searchHistoryDropdown'));
        this.performSearch(query);
    },

    removeRecentSearch(index) {
        this.recentSearches.splice(index, 1);
        this.saveRecentSearches();
        this.showSearchHistory(document.getElementById('searchHistoryDropdown'));
    },

    clearRecentSearches() {
        this.recentSearches = [];
        this.saveRecentSearches();
        this.hideSearchHistory(document.getElementById('searchHistoryDropdown'));
    },

    getTimeAgo(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days > 0) return `il y a ${days}j`;
        if (hours > 0) return `il y a ${hours}h`;
        if (minutes > 0) return `il y a ${minutes}min`;
        return 'maintenant';
    },

    async performSearch(query) {
        if (!query.trim()) return;

        const trimmedQuery = query.trim();
        console.log('Searching for:', trimmedQuery, 'Length:', trimmedQuery.length);

        // Cacher le dropdown d'historique
        this.hideSearchHistory(document.getElementById('searchHistoryDropdown'));

        try {
            // Ajouter à l'historique de recherche
            this.addToRecentSearches(trimmedQuery);

            // Détecter le type de recherche - check address length first before checking if it's all digits
            if (trimmedQuery.length === 98 || trimmedQuery.length === 48 || trimmedQuery.length === 47 || trimmedQuery.length === 66) {
                console.log('Detected as address');
                await this.searchAddress(trimmedQuery);
            } else if (trimmedQuery.length === 64 || trimmedQuery.length === 44) {
                console.log('Detected as hash');
                await this.searchByHash(trimmedQuery);
            } else if (/^\d+$/.test(trimmedQuery)) {
                console.log('Detected as block height');
                await this.searchBlockByHeight(parseInt(trimmedQuery));
            } else {
                console.log('Unrecognized format, length:', trimmedQuery.length);
                Utils.showToast(`Unrecognized search format (${trimmedQuery.length} characters)`, 'error');
            }
        } catch (error) {
            Utils.showToast('Search error', 'error');
            console.error('Search error:', error);
        }
    },

    async searchBlockByHeight(height) {
        try {
            const blockData = await API.getBlocksByHeight(height);
            if (blockData.entries && blockData.entries.length > 0) {
                // Utiliser les données directement au lieu d'un nouvel appel API
                const block = blockData.entries[0];
                BlockExplorer.renderBlockModal(block);
                document.getElementById('modal').style.display = 'block';
            } else {
                Utils.showToast('No block found at this height', 'error');
            }
        } catch (error) {
            Utils.showToast('Block not found', 'error');
            console.error('searchBlockByHeight error:', error);
        }
    },

    async searchByHash(hash) {
        try {
            // Try as transaction first
            const txData = await API.getTransaction(hash);
            if (txData) {
                this.showTransactionModal(txData);
                return;
            }
        } catch (txError) {
            // Not a transaction, try as block hash
            try {
                const blockData = await API.getEntry(hash);
                if (blockData && blockData.entry) {
                    BlockExplorer.renderBlockModal(blockData.entry);
                    document.getElementById('modal').style.display = 'block';
                    return;
                }
            } catch (blockError) {
                Utils.showToast('Hash not found', 'error');
                console.error('Hash search failed:', blockError);
            }
        }
    },

    async searchAddress(address) {
        console.log('Searching address:', address);
        try {
            // Naviguer vers la page adresse
            AppState.currentAddress = address;
            PageManager.showPage('address', true, { address: address });
        } catch (error) {
            console.error('Erreur recherche adresse:', error);
            Utils.showToast('Error opening address page', 'error');
        }
    },

    async searchTransactionByHash(txHash) {
        console.log('Searching transaction:', txHash);
        try {
            const txData = await API.getTransaction(txHash);
            if (txData) {
                this.showTransactionModal(txData);
                Utils.showToast('Transaction found!', 'success');
            } else {
                Utils.showToast('Transaction not found', 'error');
            }
        } catch (error) {
            console.error('searchTransactionByHash error:', error);
            Utils.showToast('Transaction not found', 'error');
        }
    },

    async showTransactionFromHash(hash) {
        try {
            const txData = await API.getTransaction(hash);
            if (txData) {
                this.showTransactionModal(txData);
            } else {
                Utils.showToast('Transaction not found', 'error');
            }
        } catch (error) {
            console.error('Error loading transaction:', error);
            Utils.showToast('Error loading transaction', 'error');
        }
    },

    goToTransactionPage(txHash) {
        // Fermer le modal d'abord
        const modal = document.getElementById('modal');
        if (modal) {
            modal.style.display = 'none';
        }
        // Puis naviguer vers la page transaction
        PageManager.showPage('transaction', true, {txHash: txHash});
    },

    goToBlockBySlot(slot) {
        // Fermer le modal d'abord
        const modal = document.getElementById('modal');
        if (modal) {
            modal.style.display = 'none';
        }
        // Utiliser le slot comme numéro de bloc
        PageManager.showPage('block', true, {blockNumber: slot.toString()});
    },


    showTransactionModal(tx) {
        const modalBody = document.getElementById('modalBody');

        if (!tx.tx || !tx.tx.action) {
            modalBody.innerHTML = '<p>Error: Invalid transaction data</p>';
            return;
        }

        const action = tx.tx.action;
        const isTransfer = action.contract === 'Coin' && action.function === 'transfer';

        // Décoder les arguments vecpak des appels de contrat
        const parsedArgs = (action.args || []).map(a => Vecpak.tryParseArg(a));
        const hasParsedArgs = parsedArgs.some(p => p !== null);
        const movedAmount = !isTransfer ? Vecpak.findAmount(parsedArgs.filter(p => p !== null)) : null;

        // Encadré "AMA Moved" pour les appels de contrat qui déplacent des AMA
        // (même présentation que le Transfer Details d'un Coin.transfer)
        let contractMovedInfo = '';
        if (movedAmount !== null) {
            contractMovedInfo = `
                <div style="background: rgba(196, 248, 42, 0.1); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <h3 style="margin: 0 0 1rem 0; color: #c4f82a;"><i class="fas fa-exchange-alt"></i> AMA Moved</h3>
                    <div style="display: grid; gap: 0.75rem;">
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                            <strong>From:</strong>
                            <span onclick="BlockExplorer.viewAddress('${tx.tx.signer}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline; font-family: monospace; word-break: break-all;">
                                ${tx.tx.signer}
                            </span>
                        </div>
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                            <strong>To:</strong>
                            <span><i class="fas fa-file-contract" style="color: #a1a1aa; margin-right: 0.4rem;"></i>${action.contract} <span style="color: #a1a1aa;">(${action.function})</span></span>
                        </div>
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                            <strong>Amount:</strong>
                            <span style="font-weight: bold; color: #c4f82a; font-size: 1.1em;">
                                ${Vecpak.formatAma(movedAmount)} AMA
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }

        // Extraire et formater le statut de la transaction (supports both old and new format)
        const status = Utils.getTransactionStatus(tx.receipt || tx.result);
        const txStatus = status.statusMessage;
        const isSuccess = status.isSuccess;

        // Formater le statut pour l'affichage (snake_case -> Title Case)
        const formatStatus = (status) => {
            if (status === 'ok' || status === ':ok') return 'OK';
            return status
                .replace(/^:/, '')
                .split('_')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        };

        const statusText = formatStatus(txStatus);
        const statusBadge = `
            <span style="
                display: inline-block;
                padding: 0.15rem 0.6rem;
                border-radius: 12px;
                font-size: 0.75rem;
                font-weight: bold;
                background: transparent;
                color: ${isSuccess ? '#32cd32' : '#ff6347'};
                border: 1px solid ${isSuccess ? '#32cd32' : '#ff6347'};
            ">
                <i class="fas fa-${isSuccess ? 'check-circle' : 'times-circle'}"></i> ${statusText}
            </span>
        `;

        // Badge de statut de finalisation
        let finalizationBadge = '';
        if (tx.metadata && tx.metadata.status) {
            const isFinalized = tx.metadata.status === 'finalized';
            const finalizationText = isFinalized ? 'Finalized' : 'Committed';
            finalizationBadge = `
                <span style="
                    display: inline-block;
                    padding: 0.15rem 0.6rem;
                    border-radius: 12px;
                    font-size: 0.75rem;
                    font-weight: bold;
                    background: transparent;
                    color: ${isFinalized ? '#0096ff' : '#ffc107'};
                    border: 1px solid ${isFinalized ? '#0096ff' : '#ffc107'};
                ">
                    <i class="fas fa-${isFinalized ? 'lock' : 'clock'}"></i> ${finalizationText}
                </span>
            `;
        }

        // Extraire les informations de transfer si c'est le cas
        let transferInfo = '';
        if (isTransfer && action.args.length >= 2) {
            const recipient = action.args[0];
            const amountValue = action.args[1];
            const symbol = action.args[2] || 'AMA';

            let formattedAmount = '';
            try {
                formattedAmount = `${parseFloat(amountValue) / 1e9} ${symbol}`;
            } catch (e) {
                formattedAmount = `${amountValue} ${symbol}`;
            }

            transferInfo = `
                <div style="background: rgba(196, 248, 42, 0.1); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <h3 style="margin: 0 0 1rem 0; color: #c4f82a;"><i class="fas fa-exchange-alt"></i> Transfer Details</h3>
                    <div style="display: grid; gap: 0.75rem;">
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                            <strong>From:</strong>
                            <span onclick="BlockExplorer.viewAddress('${tx.tx.signer}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline; font-family: monospace; word-break: break-all;">
                                ${tx.tx.signer}
                            </span>
                        </div>
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                            <strong>To:</strong>
                            <span onclick="BlockExplorer.viewAddress('${recipient}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline; font-family: monospace; word-break: break-all;">
                                ${recipient}
                            </span>
                        </div>
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                            <strong>Amount:</strong>
                            <span style="font-weight: bold; color: #c4f82a; font-size: 1.1em;">
                                ${formattedAmount}
                            </span>
                        </div>
                        ${tx.metadata && tx.metadata.entry_slot ? `
                        <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                            <strong>Date:</strong>
                            <span style="color: #a1a1aa;">
                                ${tx.tx.nonce ?
                                    new Date(tx.tx.nonce / 1000000).toLocaleString('fr-FR', {
                                        day: '2-digit',
                                        month: '2-digit',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        second: '2-digit'
                                    }) :
                                    Utils.formatSlotToDateTime(tx.metadata.entry_slot)
                                }
                            </span>
                        </div>` : ''}
                    </div>
                </div>
            `;
        }

        // Format execution info section
        let executionInfo = '';
        const txReceipt = tx.receipt || tx.result;
        if (txReceipt) {
            const hasExecUsed = txReceipt.exec_used !== undefined;
            const hasLogs = txReceipt.logs && txReceipt.logs.length > 0;

            if (hasExecUsed || hasLogs) {
                executionInfo = `
                    <div style="background: rgba(255, 193, 7, 0.1); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                        <h3 style="margin: 0 0 1rem 0; color: rgb(255, 193, 7);"><i class="fas fa-tachometer-alt"></i> Execution Details</h3>
                        <div style="display: grid; gap: 0.75rem;">
                            ${hasExecUsed ? `
                                <div style="display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center;">
                                    <strong>Gas Used:</strong>
                                    <span style="font-family: monospace; color: rgb(255, 193, 7);">${(txReceipt.exec_used / 1e9).toFixed(6)} AMA</span>
                                </div>
                            ` : ''}
                            ${hasLogs ? `
                                <div style="display: grid; gap: 0.5rem;">
                                    <strong>Logs:</strong>
                                    <div style="background: rgba(0,0,0,0.3); padding: 0.75rem; border-radius: 6px; border-left: 3px solid rgb(255, 193, 7);">
                                        ${txReceipt.logs.map((log, idx) => `
                                            <div style="font-family: monospace; font-size: 0.9em; padding: 0.25rem 0; color: #e0e0e0;">
                                                <span style="color: rgb(255, 193, 7); margin-right: 0.5rem;">[${idx + 1}]</span>${log}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `;
            }
        }

        // Section arguments : onglets Parsed / Raw quand du vecpak est décodé
        let argsSection = '';
        if (action.args && action.args.length > 0) {
            const rawPanel = `
                <div style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 8px; font-family: monospace; font-size: 0.9em; overflow-x: auto;">
                    <pre>${JSON.stringify(action.args, null, 2)}</pre>
                </div>
            `;
            if (hasParsedArgs) {
                const parsedPanel = action.args.map((arg, i) => `
                    <div class="vp-arg">
                        <div class="vp-arg-label">arg ${i}${parsedArgs[i] !== null ? ' <span class="vp-tag">vecpak</span>' : ''}</div>
                        ${parsedArgs[i] !== null ? Vecpak.renderValue(parsedArgs[i]) : `<span class="vp-plain">${Vecpak.escapeHtml(arg)}</span>`}
                    </div>
                `).join('');
                argsSection = `
                    <div style="margin-top: 2rem;">
                        <h3>Arguments</h3>
                        <div class="args-tabs">
                            <button class="args-tab active" onclick="SearchManager.showArgsTab('parsed', this)">Parsed Arguments</button>
                            <button class="args-tab" onclick="SearchManager.showArgsTab('raw', this)">Raw Arguments</button>
                        </div>
                        <div id="argsPanelParsed" class="args-panel">${parsedPanel}</div>
                        <div id="argsPanelRaw" class="args-panel" style="display: none;">${rawPanel}</div>
                    </div>
                `;
            } else {
                argsSection = `
                    <div style="margin-top: 2rem;">
                        <h3>Raw Arguments</h3>
                        ${rawPanel}
                    </div>
                `;
            }
        }

        const dateStr = tx.tx.nonce ? new Date(tx.tx.nonce / 1000000).toLocaleString() : '-';
        const blockLink = tx.metadata
            ? `<span onclick="SearchManager.goToBlockBySlot(${tx.metadata.entry_height})" style="cursor: pointer; color: #c4f82a; text-decoration: underline;" title="Cliquer pour voir les détails du bloc">${tx.metadata.entry_height}</span> <span style="color: #666;">·</span> `
            : '';

        const html = `
            <h2>Transaction Details</h2>
            <div class="tx-hash-line">
                <span class="tx-hash" onclick="SearchManager.goToTransactionPage('${tx.hash}')" title="Cliquer pour aller à la page de la transaction">${tx.hash}</span>
                ${statusBadge}${finalizationBadge}
            </div>
            ${transferInfo}
            ${contractMovedInfo}
            ${executionInfo}
            <div class="tx-meta-grid">
                <span class="tx-meta-label">Call</span>
                <span class="tx-meta-value"><span class="tx-call-contract">${action.contract}</span><span class="tx-call-sep">.</span><span class="tx-call-function">${action.function}</span></span>
                ${!isTransfer ? `
                    <span class="tx-meta-label">Signer</span>
                    <span class="tx-meta-value"><span onclick="BlockExplorer.viewAddress('${tx.tx.signer}')" style="cursor: pointer; color: #c4f82a; text-decoration: underline;">${tx.tx.signer}</span></span>
                ` : ''}
                <span class="tx-meta-label">${tx.metadata ? 'Block' : 'Date'}</span>
                <span class="tx-meta-value">${blockLink}${dateStr}</span>
                <span class="tx-meta-label">Nonce</span>
                <span class="tx-meta-value">${tx.tx.nonce}</span>
            </div>

            ${argsSection}
        `;
        modalBody.innerHTML = html;
        document.getElementById('modal').style.display = 'block';
    },

    showArgsTab(which, btn) {
        document.querySelectorAll('.args-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('argsPanelParsed').style.display = which === 'parsed' ? 'block' : 'none';
        document.getElementById('argsPanelRaw').style.display = which === 'raw' ? 'block' : 'none';
    },

    showAddressModal(address, balances) {
        const modalBody = document.getElementById('modalBody');
        const html = `
            <h2>Address Details</h2>
            <div style="margin: 2rem 0;">
                <div><strong>Address:</strong> <span onclick="Utils.copyToClipboard('${address}')" style="cursor: pointer; color: #c4f82a;">${Utils.formatHash(address, 16)}</span></div>
                <h3 style="margin: 2rem 0 1rem 0;">Balances:</h3>
                <div style="display: grid; gap: 0.5rem;">
                    ${balances.map(balance => `
                        <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
                            <span>${balance.symbol}</span>
                            <span class="text-primary">${balance.float}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        modalBody.innerHTML = html;
        document.getElementById('modal').style.display = 'block';
    }
};

// Modal
const ModalManager = {
    init() {
        const modal = document.getElementById('modal');
        const closeBtn = document.querySelector('.modal-close');

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            // Si on est sur une page "block" ou "transaction", retourner à la page précédente
            if (AppState.currentPage === 'block' || AppState.currentPage === 'transaction') {
                PageManager.showPage('home');
            }
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                // Si on est sur une page "block" ou "transaction", retourner à la page précédente
                if (AppState.currentPage === 'block' || AppState.currentPage === 'transaction') {
                    PageManager.showPage('home');
                }
            }
        });
    }
};

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    PageManager.init();
    SearchManager.init();
    ModalManager.init();
    WebSocketManager.init();
    AccountTracker.init();

    // Rafraîchissement automatique désactivé (WebSocket prend le relais)
    // setInterval(() => {
    //     if (AppState.currentPage === 'home') {
    //         PageManager.loadHomePage();
    //     }
    // }, 30000);

    // Rafraîchissement automatique désactivé (WebSocket prend le relais)
    // setInterval(async () => {
    //     if (AppState.currentPage === 'home') {
    //         try {
    //             // Charger seulement les stats pour avoir le slot actuel
    //             const stats = await API.getStats();
    //             if (stats) {
    //                 AppState.stats = stats.stats;
    //             }
    //
    //             // Charger seulement les derniers blocs
    //             await PageManager.loadLatestBlocks();
    //         } catch (error) {
    //             console.error('Error refreshing latest blocks:', error);
    //         }
    //     }
    // }, 10000);

    // Mise à jour des temps relatifs toutes les secondes
    // On ajoute le temps écoulé depuis le chargement au temps initial
    setInterval(() => {
        if (AppState.currentPage === 'home') {
            const timeElements = document.querySelectorAll('.block-item .time');
            const now = Date.now();

            timeElements.forEach(element => {
                const loadTime = parseInt(element.getAttribute('data-load-time'));
                const initialText = element.getAttribute('data-initial-text');

                if (!loadTime || !initialText) return;

                // Calculer le temps écoulé depuis le chargement
                const elapsedSeconds = Math.floor((now - loadTime) / 1000);

                // Parser le texte initial pour extraire la valeur
                let match;
                let baseSeconds = 0;

                if (initialText === 'now') {
                    baseSeconds = 0;
                } else if (match = initialText.match(/il y a (\d+)s/)) {
                    baseSeconds = parseInt(match[1]);
                } else if (match = initialText.match(/il y a (\d+)min/)) {
                    baseSeconds = parseInt(match[1]) * 60;
                } else if (match = initialText.match(/il y a (\d+)h/)) {
                    baseSeconds = parseInt(match[1]) * 3600;
                } else if (match = initialText.match(/il y a (\d+)j/)) {
                    baseSeconds = parseInt(match[1]) * 86400;
                } else {
                    // Format non reconnu, ne rien changer
                    return;
                }

                // Temps total = temps initial + temps écoulé
                const totalSeconds = baseSeconds + elapsedSeconds;
                const minutes = Math.floor(totalSeconds / 60);
                const hours = Math.floor(minutes / 60);
                const days = Math.floor(hours / 24);

                let newText;
                if (days > 0) newText = `il y a ${days}j`;
                else if (hours > 0) newText = `il y a ${hours}h`;
                else if (minutes > 0) newText = `il y a ${minutes}min`;
                else if (totalSeconds > 30) newText = `il y a ${totalSeconds}s`;
                else newText = 'now';

                element.textContent = newText;
            });
        }
    }, 1000);
});
