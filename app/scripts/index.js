// const toast = document.getElementById("toast");
// // Use 'include' to embed additional details in the response.
// // const embed = {
// //     contact: ["owner", "source", "creater", "updater"],
// //     account: ["industry_type", "business_type", "territory", "creater", "updater"],
// //     deal: ["sales_accounts", "contacts", "deal_type", "deal_stages", "creater", "updater"]
// // };

// // no need to process the ommited fields from respective modules. These fields are not needed
// const ommitedFields = {
//     contact: ["lifecycle_stage_id", "contact_status_id", "lost_reason_id", "lists", "campaign"],
//     deal: ["campaign"],
//     account: []
// };

// async function sidebarAppInit(client, iparams){
//     try {
//         const agent = (await client.data.get("loggedInUser"))?.loggedInUser?.user || {id:""};
//         if(!agent.id){
//             console.error("Not able to find logged in agent");
//             return
//         }
//         console.log("loggedInUser", agent);
//         console.log("iparams in app.js", iparams.fieldConfig);
//         const salesContact = await findUserInFreshsales(client, agent);
//         if(!salesContact){
//             // no contact found
//             return
//         }
//         // get contact, account and deals fields
//         const contactFields = await getAllFields(client, iparams, "getContactFields");
//         const accountFields = await getAllFields(client, iparams, "getAccountsFields");
//         const dealFields = await getAllFields(client, iparams, "getDealsFields");
//         // get contact and deal using contact ID
//         const contactAndDeals = await getContactAndDeals(client, salesContact.id);
//         // get detailed data of accounts 
//         const accounts = await getAccounts(client, contactAndDeals.sales_accounts);
//         // sample output for iparams.fieldConfig
//         // {"contact": ["emails","first_name"],"deal": ["contacts","deal_type_id","name","amount"],"account": ["name","website"]}

//         // render modules based on selection
//         // on click - add event listner to module to list down the sub-cards for the selected module
//         // on click - add event listner to sub-card, when user clicks open a modal to show the details of selected sub-card
//     } catch (error) {
//         console.log("Error in sidebar init", error);
//     }
// }

// async function findUserInFreshsales(client, agent){
//     console.log(agent)
//     try {
//         const email = agent.email || "";
//         const phone = agent.phone || "";
//         const mobile = agent.mobile || "";
//         let contactFromSales;
//         // search by email
//         if(email){
//             const response = await searchContact(email, client);
//             if((Object.keys(response)).length){
//                 contactFromSales = response;
//             }
//         }
//         // search by phone number
//         if(phone && !(Object.keys(contactFromSales)).length){
//             const response = await searchContact(phone, client);
//             if((Object.keys(response)).length){
//                 contactFromSales = response;
//             }
//         }
//         // search by mobile number
//         if(mobile && !(Object.keys(contactFromSales)).length){
//             const response = await searchContact(mobile, client);
//             if((Object.keys(response)).length){
//                 contactFromSales = response;
//             }
//         }
//         // if no contact found
//         if(!(Object.keys(contactFromSales)).length){
//             console.log("This contact is not registered in Freshsales");
//             return false
//         }
//         console.log("search result", contactFromSales);
//         // if contact is avaialble in freshsales
//         return contactFromSales
//     } catch (error) {
//         console.error("Failed to find contact in Freshsales", error);
//         throw error
//     }
// }

// async function searchContact(searchContent, client){
//     try {
//         const contactResponse = await client.request.invokeTemplate("searchContactInSales", {
//             context: {
//                 queryValue: searchContent
//             }
//         });
//         const parsedContact = JSON.parse(contactResponse.response);
//         if(parsedContact.length){
//             return parsedContact[0]
//         } else {
//             return {}
//         }
//     } catch (error) {
//         console.error("Error in searching contact", error);
//         throw error
//     }
// }

// async function getContactAndDeals(client, salesContactID){
//     try {
//         const getContactAndDealsResponse = await client.request.invokeTemplate("getContactAndDeals", {
//             context: {
//                 "include": "deals,owner,source,creater,updater",
//                 "contactId": salesContactID
//             }
//         });
//         const parsedResponse = JSON.parse(getContactAndDealsResponse.response) || {};
//         return parsedResponse
//     } catch (error) {
//         console.log("Error in fetching contact and deals data", error);
//         throw error
//     }
// }

// async function getAllFields(client, iparams, requestName){
//     try {
//         const getFieldsResponse = await client.request.invokeTemplate(requestName, {
//             domain: iparams.salesDomain,
//             apikey: iparams.salesApikey
//         });
//         const parsedResponse = (JSON.parse(getFieldsResponse.response))?.fields || {};
//         return parsedResponse
//     } catch (error) {
//         console.log("Error in fetching fields", error);
//         throw error
//     }
// }

// async function getAccounts(client, accountsArray){
//     try {
//         if(!accountsArray?.length){
//             console.log("No account available for this contact");
//             return
//         }
//         const accountsId = accountsArray.filter(account => account.id);
//         const accounts = [];
//         // looping to get all account data
//         for(let i=0; i<accountsId.length; i++){
//             const accountResponse = await client.request.invokeTemplate("getAccountDetails", {
//                 context: {
//                     accountId: accountsId[i]
//                 }
//             });
//             const parsedResponse = JSON.parse(accountResponse.response);
//         }
//     } catch (error) {
//         console.error("Failed to fetch complete account data", error);
//         throw error
//     }
// }

// ==============================================================================

const toast = document.getElementById("toast");
// Use 'include' to embed additional details in the response.
// const embed = {
//     contact: ["owner", "source", "creater", "updater"],
//     account: ["industry_type", "business_type", "territory", "creater", "updater"],
//     deal: ["sales_accounts", "contacts", "deal_type", "deal_stages", "creater", "updater"]
// };

// no need to process the ommited fields from respective modules. These fields are not needed
const ommitedFields = {
    contact: ["lifecycle_stage_id", "contact_status_id", "lost_reason_id", "lists", "campaign"],
    deal: ["campaign"],
    account: []
};

async function sidebarAppInit(client, iparams){
    try {
        const agent = (await client.data.get("loggedInUser"))?.loggedInUser?.user || {id:""};
        if(!agent.id){
            console.error("Not able to find logged in agent");
            return
        }
        console.log("loggedInUser", agent);
        console.log("iparams in app.js", iparams.fieldConfig);
        const salesContact = await findUserInFreshsales(client, agent);
        if(!salesContact){
            // no contact found
            return
        }
        // get contact, account and deals fields
        const contactFields = await getAllFields(client, iparams, "getContactFieldsTS");
        const accountFields = await getAllFields(client, iparams, "getAccountsFieldsTS");
        const dealFields = await getAllFields(client, iparams, "getDealsFieldsTS");
        // get contact and deal using contact ID
        const contactAndDeals = await getContactAndDeals(client, salesContact.id);
        // get detailed data of accounts 
        const accounts = await getAccounts(client, contactAndDeals.sales_accounts);
        await processAllData(contactAndDeals, accounts, contactFields, accountFields, dealFields)
        // sample output for iparams.fieldConfig
        // {"contact": ["emails","first_name"],"deal": ["contacts","deal_type_id","name","amount"],"account": ["name","website"]}

        // render modules based on selection
        // on click - add event listner to module to list down the sub-cards for the selected module
        // on click - add event listner to sub-card, when user clicks open a modal to show the details of selected sub-card
    } catch (error) {
        console.log("Error in sidebar init", error);
    }
}

async function findUserInFreshsales(client, agent){
    console.log(agent)
    try {
        const email = agent.email || "";
        const phone = agent.phone || "";
        const mobile = agent.mobile || "";
        let contactFromSales;
        // search by email
        if(email){
            const response = await searchContact(email, client);
            if((Object.keys(response)).length){
                contactFromSales = response;
            }
        }
        // search by phone number
        if(phone && !(Object.keys(contactFromSales)).length){
            const response = await searchContact(phone, client);
            if((Object.keys(response)).length){
                contactFromSales = response;
            }
        }
        // search by mobile number
        if(mobile && !(Object.keys(contactFromSales)).length){
            const response = await searchContact(mobile, client);
            if((Object.keys(response)).length){
                contactFromSales = response;
            }
        }
        // if no contact found
        if(!(Object.keys(contactFromSales)).length){
            console.log("This contact is not registered in Freshsales");
            return false
        }
        console.log("search result", contactFromSales);
        // if contact is avaialble in freshsales
        return contactFromSales
    } catch (error) {
        console.error("Failed to find contact in Freshsales", error);
        throw error
    }
}

async function searchContact(searchContent, client){
    try {
        const contactResponse = await client.request.invokeTemplate("searchContactInSales", {
            context: {
                queryValue: searchContent
            }
        });
        const parsedContact = JSON.parse(contactResponse.response);
        if(parsedContact.length){
            return parsedContact[0]
        } else {
            return {}
        }
    } catch (error) {
        console.error("Error in searching contact", error);
        throw error
    }
}

async function getContactAndDeals(client, salesContactID){
    try {
        const getContactAndDealsResponse = await client.request.invokeTemplate("getContactAndDeals", {
            context: {
                "include": "deals,owner,source,creater,updater",
                "contactId": salesContactID
            }
        });
        const parsedResponse = JSON.parse(getContactAndDealsResponse.response) || {};
        return parsedResponse
    } catch (error) {
        console.log("Error in fetching contact and deals data", error);
        throw error
    }
}

async function getAllFields(client, iparams, requestName){
    console.log("request name", requestName, iparams);
    try {
        const getFieldsResponse = await client.request.invokeTemplate(requestName, {
            context: {
                domain: iparams.salesDomain,
                apikey: iparams.salesApikey
            }
        });
        const parsedResponse = (JSON.parse(getFieldsResponse.response))?.fields || {};
        return parsedResponse
    } catch (error) {
        console.log("Error in fetching fields", error);
        throw error
    }
}

async function getAccounts(client, accountsArray){
    try {
        if(!accountsArray?.length){
            console.log("No account available for this contact");
            return
        }
        const accountsId = accountsArray.map(account => account.id);
        console.log("accountsId", accountsId);
        const accounts = [];
        // looping to get all account data
        for(let i=0; i<accountsId.length; i++){
            const accountResponse = await client.request.invokeTemplate("getAccountDetails", {
                context: {
                    accountId: accountsId[i],
                    include: "industry_type,business_type,territory"
                }
            });
            const parsedResponse = (JSON.parse(accountResponse.response));
            // const parsedResponse = (JSON.parse(accountResponse.response))?.sales_account;
            accounts.push(parsedResponse);
        }
        console.log("accountResponse.response", accounts);
        return accounts
    } catch (error) {
        console.error("Failed to fetch complete account data", error);
        throw error
    }
}

// ==============================================================================
// DATA PROCESSING & TRANSFORMATION FUNCTIONS
// ==============================================================================

/**
 * Orchestrates the full data processing pipeline after all API calls complete.
 *
 * Steps performed:
 *  1. Receives raw contact/deals response, accounts array, and all field metadata.
 *  2. Builds a field-name-keyed lookup map for each module (contact, deal, account).
 *  3. Merges custom_field keys from the raw data into the field map so custom fields
 *     are treated identically to standard fields.
 *  4. Transforms each module's raw data using processFields().
 *  5. Returns the final structured output: { contact, accounts, deals }.
 *
 * @param {Object} contactAndDeals  - Parsed response from getContactAndDeals()
 * @param {Array}  accountsData     - Array of parsed account response objects from getAccounts()
 * @param {Array}  contactFields    - Field metadata array from getAllFields() for contacts
 * @param {Array}  accountFields    - Field metadata array from getAllFields() for accounts
 * @param {Array}  dealFields       - Field metadata array from getAllFields() for deals
 * @returns {Object} { contact: {}, accounts: [], deals: [] }
 */
function processAllData(contactAndDeals, accountsData, contactFields, accountFields, dealFields) {
    try {
        console.log("[processAllData] Starting full data transformation...");

        // --- Build field-name-keyed maps for fast lookup by backend name ---
        // Each map: { fieldName: fieldMetadataObject }
        const contactFieldMap = buildFieldMap(contactFields);
        const accountFieldMap = buildFieldMap(accountFields);
        const dealFieldMap    = buildFieldMap(dealFields);

        console.log("[processAllData] Field maps built.");
        console.log("[processAllData] Contact field count:", Object.keys(contactFieldMap).length);
        console.log("[processAllData] Account field count:", Object.keys(accountFieldMap).length);
        console.log("[processAllData] Deal field count:",    Object.keys(dealFieldMap).length);

        // --- Process Contact ---
        const rawContact = contactAndDeals?.contact || {};
        console.log("[processAllData] Raw contact data:", rawContact);

        // Merge custom_field keys into the field map so they are processed uniformly
        const contactFieldMapWithCustom = mergeCustomFieldsIntoMap(rawContact, contactFieldMap, contactFields);
        const processedContact = processFields(rawContact, contactFieldMapWithCustom, ommitedFields.contact, null);
        console.log("[processAllData] Processed contact:", processedContact);

        // --- Process Deals ---
        const rawDeals = contactAndDeals?.deals || [];
        console.log("[processAllData] Raw deals count:", rawDeals.length);

        // The contact/deals response carries supporting lookup collections for deals
        const dealLookups = buildDealLookups(contactAndDeals);
        console.log("[processAllData] Deal lookup collections built:", Object.keys(dealLookups));

        const processedDeals = rawDeals.map((rawDeal, idx) => {
            console.log(`[processAllData] Processing deal ${idx + 1}/${rawDeals.length}: "${rawDeal.name}"`);
            // Merge custom_field keys from this specific deal record into the map
            const dealFieldMapWithCustom = mergeCustomFieldsIntoMap(rawDeal, dealFieldMap, dealFields);
            return processFields(rawDeal, dealFieldMapWithCustom, ommitedFields.deal, dealLookups);
        });
        console.log("[processAllData] Processed deals:", processedDeals);

        // --- Process Accounts ---
        const processedAccounts = (accountsData || []).map((accountResponse, idx) => {
            // getAccounts() resolves individual account API responses.
            // Each response contains a `sales_account` object plus inline lookup
            // collections (industry_types, business_types, territories) which act
            // as deal-style lookups for account dropdown fields.
            const rawAccount = accountResponse?.sales_account || {};
            console.log(`[processAllData] Processing account ${idx + 1}: "${rawAccount.name}"`);

            const accountLookups = buildAccountLookups(accountResponse);
            const accountFieldMapWithCustom = mergeCustomFieldsIntoMap(rawAccount, accountFieldMap, accountFields);
            return processFields(rawAccount, accountFieldMapWithCustom, ommitedFields.account, accountLookups);
        });
        console.log("[processAllData] Processed accounts:", processedAccounts);

        const finalOutput = {
            contact:  processedContact,
            accounts: processedAccounts,
            deals:    processedDeals
        };

        console.log("[processAllData] ✅ Final transformed output:", JSON.stringify(finalOutput, null, 2));
        return finalOutput;

    } catch (error) {
        console.error("[processAllData] Error during data transformation:", error);
        throw error;
    }
}

/**
 * Builds a flat map of { fieldName -> fieldMetadata } from a fields array.
 * Both standard fields (default: true) and custom fields (default: false, name starts with "cf_")
 * are included so the same lookup mechanism works for both.
 *
 * @param {Array} fields - Array of field metadata objects from getAllFields()
 * @returns {Object} Map of { name: fieldMetadataObject }
 */
function buildFieldMap(fields) {
    const map = {};
    if (!Array.isArray(fields)) {
        console.warn("[buildFieldMap] Expected an array but received:", typeof fields);
        return map;
    }
    fields.forEach(field => {
        if (field?.name) {
            map[field.name] = field;
        }
    });
    return map;
}

/**
 * Merges custom field keys found inside a record's `custom_field` object into
 * the field map. Custom fields live inside `record.custom_field` (e.g.
 * { cf_custom_dropdown_test: "Test-1" }) and have corresponding metadata entries
 * in the fields array where `default: false` and `name` starts with "cf_".
 *
 * Why this is needed:
 *   - Standard fields are top-level keys on the record (e.g. record.name).
 *   - Custom fields are nested under record.custom_field (e.g. record.custom_field.cf_foo).
 *   - We hoist the custom_field keys to the top level of a working copy of the
 *     record inside processFields() so both can be iterated uniformly.
 *
 * @param {Object} rawRecord  - Raw API record (contact / deal / account)
 * @param {Object} fieldMap   - Existing field map built from standard metadata
 * @param {Array}  allFields  - Full fields array (includes custom field metadata)
 * @returns {Object} Enhanced field map that also contains custom field entries
 */
function mergeCustomFieldsIntoMap(rawRecord, fieldMap, allFields) {
    // Clone so we don't mutate the shared fieldMap
    const merged = Object.assign({}, fieldMap);

    const customFieldData = rawRecord?.custom_field || {};
    if (!Object.keys(customFieldData).length) {
        return merged; // No custom fields on this record
    }

    // Find metadata for each custom field key present on the record
    Object.keys(customFieldData).forEach(cfKey => {
        if (!merged[cfKey]) {
            // Look it up in the full fields list
            const metaEntry = (allFields || []).find(f => f.name === cfKey);
            if (metaEntry) {
                merged[cfKey] = metaEntry;
                console.log(`[mergeCustomFieldsIntoMap] Merged custom field into map: ${cfKey} (type: ${metaEntry.type})`);
            } else {
                // No metadata found — create a minimal placeholder so the value still appears
                console.warn(`[mergeCustomFieldsIntoMap] No metadata found for custom field "${cfKey}", using raw value.`);
                merged[cfKey] = { name: cfKey, type: "text", choices: [], default: false };
            }
        }
    });

    return merged;
}

/**
 * Builds the deal-specific supporting lookup collections from the contactAndDeals
 * API response. These collections are used to resolve dropdown IDs that are not
 * present in the field metadata's `choices` array.
 *
 * The lookup object is a flat key->array map. Resolution happens in resolveDropdown().
 *
 * Lookup collections included:
 *   currencies, lead_sources, deal_pipelines, deal_stages, deal_types,
 *   deal_reasons, deal_payment_statuses, territories, users
 *
 * @param {Object} contactAndDeals - Full parsed response from getContactAndDeals()
 * @returns {Object} { collectionName: [{ id, name }] }
 */
function buildDealLookups(contactAndDeals) {
    if (!contactAndDeals || typeof contactAndDeals !== "object") return {};
    return {
        currencies:            contactAndDeals.currencies            || [],
        lead_sources:          contactAndDeals.lead_sources          || [],
        deal_pipelines:        contactAndDeals.deal_pipelines        || [],
        deal_stages:           contactAndDeals.deal_stages           || [],
        deal_types:            contactAndDeals.deal_types            || [],
        deal_reasons:          contactAndDeals.deal_reasons          || [],
        deal_payment_statuses: contactAndDeals.deal_payment_statuses || [],
        territories:           contactAndDeals.territories           || [],
        users:                 contactAndDeals.users                 || []
    };
}

/**
 * Builds account-specific lookup collections from a single account API response.
 * The account endpoint returns inline `industry_types`, `business_types`, and
 * `territories` which are used to resolve IDs for those dropdown fields.
 *
 * @param {Object} accountResponse - Parsed response from the account detail API
 * @returns {Object} { collectionName: [{ id, name }] }
 */
function buildAccountLookups(accountResponse) {
    if (!accountResponse || typeof accountResponse !== "object") return {};
    return {
        industry_types: accountResponse.industry_types || [],
        business_types: accountResponse.business_types || [],
        territories:    accountResponse.territories    || []
    };
}

/**
 * Transforms a single raw record (contact, deal, or account) into a clean
 * display-ready object using the provided field map.
 *
 * Processing steps for each field:
 *  1. Skip fields in the omittedFields list.
 *  2. Retrieve the raw value from the record. For custom fields (name starts
 *     with "cf_"), the value is read from record.custom_field[fieldName].
 *  3. Skip null / undefined values (they produce no key in the output).
 *  4. Apply type-specific transformation:
 *       - date / datetime → formatDate() → "DD/MM/YYYY"
 *       - dropdown        → resolveDropdown() → display string
 *       - multi_select_dropdown → resolveMultiSelect() → comma-separated display string
 *       - auto_complete   → resolveAutoComplete() → display string or raw value
 *       - group_field     → resolveGroupField() → formatted string or array
 *       - number / text / textarea → raw value (cast to string where appropriate)
 *  5. Assign the resolved value using the backend field name as the key.
 *
 * @param {Object}   rawRecord     - Raw API record object
 * @param {Object}   fieldMap      - Field name → metadata map (incl. custom fields)
 * @param {Array}    omitList      - Array of field names to skip (from ommitedFields)
 * @param {Object|null} lookups    - Supporting lookup collections (deals/accounts) or null
 * @returns {Object} Transformed record with backend field names as keys
 */
function processFields(rawRecord, fieldMap, omitList, lookups) {
    const result = {};

    if (!rawRecord || typeof rawRecord !== "object") {
        console.warn("[processFields] Received empty or invalid record, returning empty object.");
        return result;
    }

    // Normalise omit list for fast membership check
    const omitSet = new Set(Array.isArray(omitList) ? omitList : []);

    // Flatten custom fields to top-level for uniform iteration.
    // We keep the original record intact and work from a merged copy.
    const flatRecord = Object.assign({}, rawRecord, rawRecord.custom_field || {});

    Object.keys(fieldMap).forEach(fieldName => {
        // Skip explicitly omitted fields
        if (omitSet.has(fieldName)) {
            console.log(`[processFields] Skipping omitted field: ${fieldName}`);
            return;
        }

        const fieldMeta  = fieldMap[fieldName];
        const fieldType  = fieldMeta?.type || "text";
        const rawValue   = flatRecord[fieldName];

        // Skip fields with no value (null, undefined, empty string)
        // if (rawValue === null || rawValue === undefined || rawValue === "") { changes1
        //     console.log(`[processFields] Field "${fieldName}" has no value, skipping.`);
        //     return;
        // }

        console.log(`[processFields] Processing field "${fieldName}" (type: ${fieldType}), raw value:`, rawValue);

        let resolvedValue;

        try {
            switch (fieldType) {
                case "date":
                case "datetime":
                    resolvedValue = formatDate(rawValue, fieldName);
                    break;

                case "dropdown":
                    resolvedValue = resolveDropdown(fieldName, rawValue, fieldMeta, lookups);
                    break;

                case "multi_select_dropdown":
                    resolvedValue = resolveMultiSelect(fieldName, rawValue, fieldMeta, lookups);
                    break;

                case "auto_complete":
                    // auto_complete fields can be lookup references (contacts, accounts)
                    // or tag lists. We surface the raw value as-is; the UI layer can
                    // further resolve these if needed.
                    resolvedValue = resolveAutoComplete(fieldName, rawValue, fieldMeta, lookups, flatRecord);
                    break;

                case "group_field":
                    // group_field holds arrays of sub-objects (e.g. emails, phone_numbers).
                    // We extract a human-readable summary.
                    resolvedValue = resolveGroupField(fieldName, rawValue, fieldMeta);
                    break;

                case "number":
                    resolvedValue = rawValue; // Keep numeric as-is
                    break;

                case "text":
                case "textarea":
                default:
                    resolvedValue = rawValue;
                    break;
            }
        } catch (fieldError) {
            console.error(`[processFields] Error processing field "${fieldName}":`, fieldError);
            resolvedValue = rawValue; // Fallback to raw value on error
        }

        // if (resolvedValue !== null && resolvedValue !== undefined) { changes2
        //     result[fieldName] = resolvedValue;
        // }
        result[fieldName] = resolvedValue ?? rawValue;
    });

    return result;
}

/**
 * Formats a date string (ISO 8601 or plain YYYY-MM-DD) to "DD/MM/YYYY".
 *
 * Handles inputs like:
 *   "2025-06-10T00:00:00Z"  →  "10/06/2025"
 *   "2025-06-12"            →  "12/06/2025"
 *
 * Returns the original value if it cannot be parsed, to prevent crashes on
 * unexpected date formats.
 *
 * @param {string} rawValue  - Raw date string from API response
 * @param {string} fieldName - Field name (used only for logging)
 * @returns {string} Formatted date "DD/MM/YYYY" or original value on failure
 */
function formatDate(rawValue, fieldName) {
    try {
        if (!rawValue) return rawValue;

        const date = new Date(rawValue);
        if (isNaN(date.getTime())) {
            console.warn(`[formatDate] Could not parse date for field "${fieldName}": ${rawValue}`);
            return rawValue;
        }

        const dd   = String(date.getUTCDate()).padStart(2, "0");
        const mm   = String(date.getUTCMonth() + 1).padStart(2, "0");
        const yyyy = date.getUTCFullYear();

        const formatted = `${dd}/${mm}/${yyyy}`;
        console.log(`[formatDate] Field "${fieldName}": "${rawValue}" → "${formatted}"`);
        return formatted;

    } catch (error) {
        console.error(`[formatDate] Unexpected error for field "${fieldName}":`, error);
        return rawValue;
    }
}

/**
 * Resolves a dropdown field's raw ID value to its human-readable display label.
 *
 * Resolution order:
 *  1. Field metadata `choices` array   — primary source for standard dropdowns.
 *  2. Supporting lookup collections    — fallback for deal/account fields whose
 *     IDs are not present in the field metadata (e.g. deal_stage_id, currency_id).
 *
 * The ID comparison uses loose equality (==) because API IDs can be numbers or
 * numeric strings depending on the field (e.g. subscription_status uses "0"/"1"
 * string IDs while owner_id uses numeric IDs).
 *
 * Lookup collection search strategy:
 *   - For each collection in `lookups`, look for an entry where entry.id == rawValue.
 *   - The display value is taken from entry.value (currencies) or entry.name (others).
 *
 * @param {string}      fieldName  - Backend field name (for logging)
 * @param {*}           rawValue   - Raw value from the record (usually an ID)
 * @param {Object}      fieldMeta  - Field metadata object containing `choices`
 * @param {Object|null} lookups    - Supporting lookup collections or null
 * @returns {string|*} Display label if resolved; original rawValue if not found
 */
function resolveDropdown(fieldName, rawValue, fieldMeta, lookups) {
    // Step 1: Try field metadata choices
    const choices = fieldMeta?.choices || [];
    if (choices.length) {
        // eslint-disable-next-line eqeqeq
        const match = choices.find(choice => choice.id == rawValue);
        if (match) {
            console.log(`[resolveDropdown] "${fieldName}" resolved via choices: ${rawValue} → "${match.value}"`);
            return match.value;
        }
    }

    // Step 2: Try supporting lookup collections
    if (lookups && typeof lookups === "object") {
        for (const [collectionName, collection] of Object.entries(lookups)) {
            if (!Array.isArray(collection)) continue;
            // eslint-disable-next-line eqeqeq
            const match = collection.find(entry => entry.id == rawValue);
            if (match) {
                // Lookup items use .name; currencies use .currency_code as the
                // most meaningful display value, falling back to .name.
                const displayValue = match.currency_code || match.value || match.name;
                console.log(`[resolveDropdown] "${fieldName}" resolved via lookup "${collectionName}": ${rawValue} → "${displayValue}"`);
                return displayValue;
            }
        }
    }

    // Could not resolve — return raw value with a warning
    console.warn(`[resolveDropdown] "${fieldName}": Could not resolve ID "${rawValue}" to a display value. Returning raw ID.`);
    return rawValue;
}

/**
 * Resolves a multi_select_dropdown field to a comma-separated display string.
 *
 * Multi-select values from Freshsales come in one of two formats:
 *   a) A semicolon-separated string of display values already resolved:
 *      "Multi-1;Multi-2"
 *   b) A single numeric ID (legacy format): 402000015296
 *
 * For format (a): splits on ";" and returns a joined string "Multi-1, Multi-2".
 * For format (b): resolves via choices / lookups the same way as resolveDropdown().
 *
 * @param {string}      fieldName - Backend field name (for logging)
 * @param {*}           rawValue  - Raw value from the record
 * @param {Object}      fieldMeta - Field metadata with `choices`
 * @param {Object|null} lookups   - Supporting lookup collections or null
 * @returns {string|*} Comma-separated display string or resolved single value
 */
function resolveMultiSelect(fieldName, rawValue, fieldMeta, lookups) {
    try {
        // Format (a): semicolon-separated display values (Freshsales sends these pre-resolved)
        if (typeof rawValue === "string" && rawValue.includes(";")) {
            const labels = rawValue.split(";").map(v => v.trim()).filter(Boolean);
            const resolved = labels.join(", ");
            console.log(`[resolveMultiSelect] "${fieldName}": parsed semicolon string → "${resolved}"`);
            return resolved;
        }

        // Format (a) — single value string that may already be a label
        if (typeof rawValue === "string") {
            // Check if it matches a choice value directly (already resolved)
            const choices = fieldMeta?.choices || [];
            const directMatch = choices.find(c => c.value === rawValue);
            if (directMatch) return directMatch.value;

            // Otherwise treat as a single ID to resolve
            return resolveDropdown(fieldName, rawValue, fieldMeta, lookups);
        }

        // Format (b): numeric ID
        return resolveDropdown(fieldName, rawValue, fieldMeta, lookups);

    } catch (error) {
        console.error(`[resolveMultiSelect] Error for field "${fieldName}":`, error);
        return rawValue;
    }
}

/**
 * Handles auto_complete fields, which can represent:
 *   - A single numeric ID referencing another record (contact, account lookup).
 *   - An array of tag strings (e.g. ["Key Stakeholder", "Influencer"]).
 *   - A string value.
 *
 * For numeric IDs, we attempt to resolve via lookups if available, otherwise
 * return the raw ID. For arrays, we join to a comma-separated string. For
 * strings, we return the value directly.
 *
 * @param {string}      fieldName  - Backend field name (for logging)
 * @param {*}           rawValue   - Raw value from the record
 * @param {Object}      fieldMeta  - Field metadata object
 * @param {Object|null} lookups    - Supporting lookup collections or null
 * @param {Object}      flatRecord - Flat (top-level) record object for context
 * @returns {string|Array|*} Human-readable value or raw value
 */
function resolveAutoComplete(fieldName, rawValue, fieldMeta, lookups, flatRecord) {
    // Arrays (e.g. tags field) — join to a readable string
    if (Array.isArray(rawValue)) {
        const joined = rawValue.join(", ");
        console.log(`[resolveAutoComplete] "${fieldName}" (array): ${JSON.stringify(rawValue)} → "${joined}"`);
        return joined;
    }

    // Numeric IDs — attempt lookup resolution
    if (typeof rawValue === "number" || (typeof rawValue === "string" && /^\d+$/.test(rawValue))) {
        if (lookups) {
            // Try to find a matching entry in any lookup collection
            for (const [collectionName, collection] of Object.entries(lookups)) {
                if (!Array.isArray(collection)) continue;
                // eslint-disable-next-line eqeqeq
                const match = collection.find(entry => entry.id == rawValue);
                if (match) {
                    const displayValue = match.display_name || match.name || match.value;
                    console.log(`[resolveAutoComplete] "${fieldName}" resolved via "${collectionName}": ${rawValue} → "${displayValue}"`);
                    return displayValue;
                }
            }
        }
        console.warn(`[resolveAutoComplete] "${fieldName}": Could not resolve ID ${rawValue}. Returning raw.`);
        return rawValue;
    }

    // String values returned as-is
    return rawValue;
}

/**
 * Handles group_field types which hold arrays of sub-objects.
 *
 * Known group_fields:
 *   - emails:        [{ value: "x@y.com", is_primary: true, label: null }]
 *   - phone_numbers: [{ value: "9876543210", label: "Personal" }]
 *   - sales_accounts: [{ name: "Acme", is_primary: true }]
 *
 * The resolution extracts the primary value first, then falls back to the first
 * item, presenting a clean string rather than a raw array.
 *
 * @param {string} fieldName - Backend field name (for logging)
 * @param {*}      rawValue  - Raw value from the record (usually an array)
 * @param {Object} fieldMeta - Field metadata object
 * @returns {string|Array|*} Display string, array, or raw value
 */
function resolveGroupField(fieldName, rawValue, fieldMeta) {
    if (!Array.isArray(rawValue) || !rawValue.length) {
        return rawValue;
    }

    // For emails: prefer primary, extract .value (email address)
    if (fieldName === "emails") {
        const primary = rawValue.find(e => e.is_primary) || rawValue[0];
        const resolved = primary?.value || primary;
        console.log(`[resolveGroupField] "${fieldName}": resolved primary email → "${resolved}"`);
        return resolved;
    }

    // For phone_numbers: list all with labels
    if (fieldName === "phone_numbers") {
        const resolved = rawValue
            .map(p => p.label ? `${p.value} (${p.label})` : p.value)
            .filter(Boolean)
            .join(", ");
        console.log(`[resolveGroupField] "${fieldName}": resolved phone list → "${resolved}"`);
        return resolved;
    }

    // For sales_accounts: list account names
    if (fieldName === "sales_accounts") {
        const resolved = rawValue
            .map(a => a.name)
            .filter(Boolean)
            .join(", ");
        console.log(`[resolveGroupField] "${fieldName}": resolved accounts list → "${resolved}"`);
        return resolved;
    }

    // Generic fallback: extract .value or .name from each item
    const resolved = rawValue
        .map(item => item.value || item.name || item)
        .filter(v => v !== null && v !== undefined)
        .join(", ");

    console.log(`[resolveGroupField] "${fieldName}": generic resolution → "${resolved}"`);
    return resolved;
}

// ==============================================================================