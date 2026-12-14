const MSGS = {
    name: 'Portal-UI',
    search: 'Search',
    entity: 'Entity',
    create: 'Create',
    edit: 'Edit',
    provenance: 'Provenance-UI'
}

// Selectors that are used more than once throughout the code
// should be made into constants for reuse here.
const SEARCH_TABLE = '.rdt_Table'
const TABLE_TD = '.rdt_TableCell'

const SELECTORS = {
    userMenu: '.navbar-nav .bi-person-circle',
    search: '.input-group #search',
    table: {
        checkAll: '[name="Select all rows"]',
        bodyCheckbox: `.rdt_TableBody input[type="checkbox"]`,
        main: SEARCH_TABLE,
        cell: TABLE_TD,
        ancestors: '.table--ancestors',
        th: `.rdt_TableHead .rdt_TableCol [role="columnheader"] [data-column-id]`,
        tr: `${SEARCH_TABLE} .rdt_TableRow`,
        td: `${SEARCH_TABLE} .rdt_TableRow ${TABLE_TD}`,
    },
    forms: {
        sampleCategory: '#sample_category',
        desc: '#description',
        protocolUrl: '#protocol_url',
        groupUuid: '#group_uuid'
    },
    modal: {
        title: '.modal-title'
    },
    btns: {
        default: '[type="button"]'
    },
    columnToggle: {
        type: '.sui-columns-toggle [aria-label="Remove Type"]',
        column: '.rdt_TableHead [data-column-id="source_type"]'
    }
}

const URLS = {
    domain: Cypress.expose('domain') || 'https://data.dev.sennetconsortium.org/',
    ubkg: Cypress.expose('ubkg_server') || 'https://ontology-api.dev.hubmapconsortium.org/'  //https://ontology.api.hubmapconsortium.org/
}

const PATHS = {
    home: URLS.domain,
    discover: `${URLS.domain}discover/metadata`,
    search: `${URLS.domain}search`,
    searchFiles: `${URLS.domain}search/files`,
    edit: `${URLS.domain}edit`,
    view: `${URLS.domain}{entity}?uuid={id}`,
    jobs: {
      admin: `${URLS.domain}admin/jobs`,
    },
    api: {
        base: `${URLS.domain}api`,
        ontology: `${URLS.domain}api/ontology/{code}`
    }
}

const DATA = {
    source: {
        mouse: {
            uuid: '15f945ec3543385e6d7c191ab8321233',
            sennetId: 'SNT489.SKVP.536'
        },
        human: {
            uuid: '34fb81da75a5386d406a7b1835d92bdd',
            sennetId: 'SNT456.NJFC.364'
        },
        public: {
            uuid: '268f736ef83a86bed16679235fa55d3b',
            sennetId: 'SNT864.XRJR.226'
        }
    },
    sample: {
        organBrain: {
            uuid: '3a54ef0a99eb5b39a0df732857bc96af',
            sennetId: 'SNT967.JSBZ.284'
        },
        organ: {
            uuid: '8ffbec4c455e024e943eb7af30874bdd',
            sennetId: 'SNT672.KZLK.674'
        },
        block: {
            uuid: '3ffd8a087f0b8e2ffb4c5566dbd6c451',
            sennetId: 'SNT329.XDJS.568'
        },
        section: {
            uuid: '88e99a8332dc4f1ab71c668a0cdcdd63',
            sennetId: 'SNT576.VGWF.323'
        }
    },
    dataset: {
        public: {
            uuid: 'd37e5cf345af440cc3fdd0bc6c031ebc',
            sennetId: 'SNT342.MDPG.595'
        },
        rnaSeq: {
            uuid: '7b59d7edad5a1bf8b60be94ed3abb48c',
            sennetId: 'SNT643.PNFP.449'
        },
        snRNAseq: {
            uuid: '3cba95bf0f16cb0bd86f054a7f52efea',
            sennetId: 'SNT877.CBGD.772'
        },
        visium: {
            uuid: '599a7980b52ea36af473877d5717ab5a',
            sennetId: 'SNT527.XVMQ.535',
            source: '4db6b80dd183311ff97548f44b727b59'
        }
    },
    upload: {
        new: {
            uuid: '9df4bf440e0b3abecc29d86dfec298be',
            sennetId: 'SNT967.KSGW.776'
        }
    },
    publication: {
        new: {
            uuid: '3175e5874cd36f2315aed3410c41c572',
            sennetId: 'SNT299.LGRV.697'
        }
    },
    collection: {
        withDataset: {
            uuid: '015ca7f7b45929b871d7d6863868058b',
            sennetId: 'SNT328.QRTS.765'
        }
    },
    epicollection: {
        withDataset: {
            uuid: '45412e45f8baef4eb607fb6f49af6245',
            sennetId: 'SNT328.QRTS.765'
        }
    }
    , browser: {
  headers: {
    'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
    'accept-language': 'en-US,en;q=0.9'
  }
}
}

const WAIT = {
    time: Cypress.expose('wait_time') || 1000
}

export { URLS, PATHS, MSGS, DATA, WAIT, SELECTORS }