// document.addEventListener("DOMContentLoaded", async function () {
//   try {
//     const _client = await app.initialized();
//     window.client = _client;
//   } catch (error) {
//     console.log("app error", error);
//     toast.trigger({
//       type: "error",
//       content: "App initialization failed. Please try later",
//     });
//   }
// });

// // html elements
// const freshsalesDomainField = document.getElementById("sales-domain");
// const freshsalesApikeyField = document.getElementById("sales-apikey");
// const freshsalesApikeyHideIcon = document.getElementById("sales-apikey-icon");
// const freshsalesValidateButton = document.getElementById("sales-validate-btn");
// const saveConfigButton = document.getElementById("save-config-btn");
// const toast = document.getElementById("toast-msg");
// const tab = document.getElementById("tabs");

// // freshsales event listners
// freshsalesValidateButton.addEventListener("fwClick", validateFreshsales);
// freshsalesApikeyHideIcon.addEventListener("click", () =>
//   tooglePasswordVisiblity(freshsalesApikeyField, freshsalesApikeyHideIcon),
// );
// freshsalesDomainField.addEventListener("fwInputClear", () => {
//   freshsalesValidateButton.disabled = false;
//   freshsalesValidateButton.innerText = "Validate";
//   validationChecklist.freshsales = false;
// });
// freshsalesDomainField.addEventListener("fwInputKeyDown", () => {
//   freshsalesValidateButton.disabled = false;
//   freshsalesValidateButton.innerText = "Validate";
//   validationChecklist.freshsales = false;
// });
// freshsalesApikeyField.addEventListener("fwInputKeyDown", () => {
//   freshsalesValidateButton.disabled = false;
//   freshsalesValidateButton.innerText = "Validate";
//   validationChecklist.freshsales = false;
// });
// freshsalesApikeyField.addEventListener("fwInputClear", () => {
//   freshsalesValidateButton.disabled = false;
//   freshsalesValidateButton.innerText = "Validate";
//   validationChecklist.freshsales = false;
// });



// // variables
// const autoTabSwitch = {
//   freshsales: false,
//   config: false
// };

// const validationChecklist = {
//   freshsales: false,
//   config: false,
// };


// async function getConfigs(iparam){
//   console.log("iparam", iparam);
//   const freshsalesDomainField = document.getElementById("sales-domain");
//   const freshsalesApikeyField = document.getElementById("sales-apikey");
//   const freshsalesValidateButton = document.getElementById("sales-validate-btn");
//   freshsalesDomainField.value = iparam.salesDomain || "";
//   freshsalesApikeyField.value = iparam.salesApikey || "";
//   freshsalesValidateButton.innerText = iparam.salesDomain && iparam.salesApikey ? "Validated" : "Validate";
//   freshsalesValidateButton.disabled = !(iparam.salesDomain && iparam.salesApikey);
//   validationChecklist.freshsales = true;
// }

// function postConfigs(data){
//   const dataToStore = {
//     salesDomain: freshsalesDomainField.value,
//     salesApikey: freshsalesApikeyField.value,
//   }
//   console.log("post config", dataToStore);
//   return dataToStore
// }

// // helper functions
// function tooglePasswordVisiblity(inputElement, icon) {
//   // toogle password field visiblity (hide/show)
//   const input_type = inputElement.type;
//   if (input_type === "password") {
//     inputElement.type = "text";
//     icon.name = "visible";
//   } else {
//     inputElement.type = "password";
//     icon.name = "hidden";
//   }
// }

// function removeProtocol(url) {
//   //   remove https from url
//   const protocol = "https://";
//   if (url.includes(protocol)) {
//     return url.split(protocol)[1];
//   } else {
//     return url;
//   }
// }

// function showInputError(element, errorMsg = "") {
//   // show error text
//   if (!element) {
//     return;
//   }
//   if (errorMsg) {
//     element.errorText = errorMsg;
//   }
//   element.state = "error";
// }

// function clearInputError(element) {
//   // clear error text
//   if (!element) {
//     return;
//   }
//   element.state = "normal";
// }

// function capitalizeFirstLetter(string) {
//   return string.charAt(0).toUpperCase() + string.slice(1);
// }


// async function validateFreshsales() {
//     try {
//        const domain = freshsalesDomainField?.value;
//        const apikey = freshsalesApikeyField?.value;
//        if(!domain){
//         freshsalesDomainField.setFocus();
//         toast.trigger({ type: "error", content: "Please enter your domain." });
//         return;
//        }
//        if(!apikey){
//         freshsalesApikeyField.setFocus();
//         toast.trigger({ type: "error", content: "Please enter your API Key." });
//         return;
//        }
//        const freshsalesDomain = removeProtocol(domain);
//        await client.request.invokeTemplate("getAllContactsFromSales", {
//         context: {
//           domain: freshsalesDomain,
//           apikey: apikey
//         },
//       });
//        if (!autoTabSwitch.freshsales) {
//          tab.activeTabIndex = 1;
//          autoTabSwitch.freshsales = true;
//        }
//        toast.trigger({
//          type: "success",
//          content: `Freshsales validated successfully`,
//        });
//        freshsalesValidateButton.innerText = "Validated";
//        freshsalesValidateButton.loading = false;
//        freshsalesValidateButton.disabled = true;
//        validationChecklist.freshsales = true;
//        console.log("validationChecklist - sales", validationChecklist);
//     } catch (error) {
//         validationChecklist.freshsales = false;
//         console.log("Error in Freshsales validation", error);
//         if (error.status == 403) {
//             toast.trigger({ type: "error", content: "Invalid domain or API key" });
//         } else if (error.errors) {
//             // 400
//             toast.trigger({
//               type: "error",
//               content: "Domain must be in this format 'domain.myfreshworks.com'",
//             });
//           } else {
//             const errorMsg = error?.message || "Invalid domain or API key";
//             toast.trigger({ type: "error", content: errorMsg });
//           }
//     }
// }

// async function fetchAllContactFields(){
//   try {
//     if(!freshsalesDomainField?.value){
//         toast.trigger({ type: "error", content: "Doamin not found" });
//         return
//     }
//     if(!freshsalesApikeyField?.value){
//         toast.trigger({ type: "error", content: "API key not found" });
//         return
//     }
//     const contactFieldResponse = await client.request.invokeTemplate("getContactFields", {
//       context: {
//         domain: freshsalesDomainField?.value,
//         apikey: freshsalesApikeyField?.value
//       }
//     });
//     const parsedResponse = JSON.parse(contactFieldResponse.response);
//     return parsedResponse?.fields || []
//   } catch (error) {
//     console.log("Error in fetching contact fields", error);
//     throw error
//   }
// }

// async function fetchAllDealsFields(){
//   try {
//     if(!freshsalesDomainField?.value){
//         toast.trigger({ type: "error", content: "Doamin not found" });
//         return
//     }
//     if(!freshsalesApikeyField?.value){
//         toast.trigger({ type: "error", content: "API key not found" });
//         return
//     }
//     const dealsFieldResponse = await client.request.invokeTemplate("getDealsFields", {
//       context: {
//         domain: freshsalesDomainField?.value,
//         apikey: freshsalesApikeyField?.value
//       }
//     });
//     const parsedResponse = JSON.parse(dealsFieldResponse.response);
//     return parsedResponse?.fields || []
//   } catch (error) {
//     console.log("Error in fetching deals fields", error);
//     throw error
//   }
// }

// async function fetchAllAccountsFields(){
//   try {
//     if(!freshsalesDomainField?.value){
//         toast.trigger({ type: "error", content: "Doamin not found" });
//         return
//     }
//     if(!freshsalesApikeyField?.value){
//         toast.trigger({ type: "error", content: "API key not found" });
//         return
//     }
//     const accountsFieldResponse = await client.request.invokeTemplate("getAccountsFields", {
//       context: {
//         domain: freshsalesDomainField?.value,
//         apikey: freshsalesApikeyField?.value
//       }
//     });
//     const parsedResponse = JSON.parse(accountsFieldResponse.response);
//     return parsedResponse?.fields || []
//   } catch (error) {
//     console.log("Error in fetching deals fields", error);
//     throw error
//   }
// }

// ─────────────────────────────────────────────
// App initialisation
// ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", async function () {
  try {
    const _client = await app.initialized();
    window.client = _client;
  } catch (error) {
    console.log("app error", error);
    toast.trigger({
      type: "error",
      content: "App initialization failed. Please try later",
    });
  }
});

// ─────────────────────────────────────────────
// Feature flags
// ─────────────────────────────────────────────

/**
 * ENABLE_FIELD_TOGGLE — when true, a chevron toggle button is shown next to
 * each entity checkbox label, allowing the user to collapse/expand the field
 * list after it has been loaded.
 * When false, the toggle button is never rendered and the field list always
 * stays open once the entity is checked (original behaviour).
 */
const ENABLE_FIELD_TOGGLE = true;

// ─────────────────────────────────────────────
// HTML element references
// ─────────────────────────────────────────────
const freshsalesDomainField     = document.getElementById("sales-domain");
const freshsalesApikeyField     = document.getElementById("sales-apikey");
const freshsalesApikeyHideIcon  = document.getElementById("sales-apikey-icon");
const freshsalesValidateButton  = document.getElementById("sales-validate-btn");
const saveConfigButton          = document.getElementById("save-config-btn");
const toast                     = document.getElementById("toast-msg");
const tab                       = document.getElementById("tabs");

// Config tab — entity checkboxes
const entityContactCheckbox  = document.getElementById("entity-contact");
const entityDealCheckbox     = document.getElementById("entity-deal");
const entityAccountCheckbox  = document.getElementById("entity-account");

// Config tab — field containers
const contactFieldsContainer = document.getElementById("contact-fields-container");
const dealFieldsContainer    = document.getElementById("deal-fields-container");
const accountFieldsContainer = document.getElementById("account-fields-container");

// Config tab — loaders & error labels
const contactLoader = document.getElementById("contact-loader");
const dealLoader    = document.getElementById("deal-loader");
const accountLoader = document.getElementById("account-loader");
const contactError  = document.getElementById("contact-error");
const dealError     = document.getElementById("deal-error");
const accountError  = document.getElementById("account-error");

// ─────────────────────────────────────────────
// State
// ─────────────────────────────────────────────

// Tracks whether Freshsales + Config sections are validated/saved
const validationChecklist = {
  freshsales: false,
  config: false,
};

// Controls one-time auto tab-switch after Freshsales validation
const autoTabSwitch = {
  freshsales: false,
  config: false,
};

// Caches field metadata after first fetch (avoids redundant API calls on re-check)
const fieldCache = {
  contact: null,
  deal: null,
  account: null,
};

// Tracks the collapsed/expanded state of each entity's field list.
// Only relevant when ENABLE_FIELD_TOGGLE is true.
const fieldListCollapsed = {
  contact: false,
  deal: false,
  account: false,
};

// ─────────────────────────────────────────────
// Freshsales tab — event listeners
// ─────────────────────────────────────────────
freshsalesValidateButton.addEventListener("fwClick", validateFreshsales);

freshsalesApikeyHideIcon.addEventListener("click", () =>
  tooglePasswordVisiblity(freshsalesApikeyField, freshsalesApikeyHideIcon)
);

// Any change to domain field resets validation state
freshsalesDomainField.addEventListener("fwInputClear", resetFreshsalesValidation);
freshsalesDomainField.addEventListener("fwInputKeyDown", resetFreshsalesValidation);

// Any change to apikey field resets validation state
freshsalesApikeyField.addEventListener("fwInputKeyDown", resetFreshsalesValidation);
freshsalesApikeyField.addEventListener("fwInputClear", resetFreshsalesValidation);

// ─────────────────────────────────────────────
// Config tab — entity checkbox event listeners
// Uses event.detail.meta.checked per Crayons fw-checkbox fwChange event spec
// Any entity check/uncheck also resets the config save state
// ─────────────────────────────────────────────

/**
 * Contact checkbox toggle:
 * - Checked   → fetch & render contact fields, show field container
 * - Unchecked → hide field container (field selections are preserved)
 */
entityContactCheckbox.addEventListener("fwChange", async (event) => {
  resetConfigSaveState();
  if (event.detail.meta.checked) {
    await renderEntityFields("contact", contactFieldsContainer, contactLoader, contactError, fetchAllContactFields);
  } else {
    hideFieldContainer(contactFieldsContainer);
  }
});

/**
 * Deal checkbox toggle:
 * - Checked   → fetch & render deal fields, show field container
 * - Unchecked → hide field container (field selections are preserved)
 */
entityDealCheckbox.addEventListener("fwChange", async (event) => {
  resetConfigSaveState();
  if (event.detail.meta.checked) {
    await renderEntityFields("deal", dealFieldsContainer, dealLoader, dealError, fetchAllDealsFields);
  } else {
    hideFieldContainer(dealFieldsContainer);
  }
});

/**
 * Account checkbox toggle:
 * - Checked   → fetch & render account fields, show field container
 * - Unchecked → hide field container (field selections are preserved)
 */
entityAccountCheckbox.addEventListener("fwChange", async (event) => {
  resetConfigSaveState();
  if (event.detail.meta.checked) {
    await renderEntityFields("account", accountFieldsContainer, accountLoader, accountError, fetchAllAccountsFields);
  } else {
    hideFieldContainer(accountFieldsContainer);
  }
});

// Save configuration button
saveConfigButton.addEventListener("fwClick", saveConfiguration);

// ─────────────────────────────────────────────
// iparams lifecycle hooks
// ─────────────────────────────────────────────

/**
 * getConfigs — called by the platform when loading previously saved iparams.
 * Restores Freshsales credentials and field selection state.
 *
 * @param {Object} iparam - Previously stored configuration object
 */
async function getConfigs(iparam) {
  console.log("iparam", iparam);

  // Restore Freshsales credentials
  freshsalesDomainField.value = iparam.salesDomain || "";
  freshsalesApikeyField.value = iparam.salesApikey || "";
  freshsalesValidateButton.innerText =
    iparam.salesDomain && iparam.salesApikey ? "Validated" : "Validate";
  freshsalesValidateButton.disabled = !!(iparam.salesDomain && iparam.salesApikey);
  validationChecklist.freshsales = true;

  // Restore field selections from saved config
  // Expected shape: { contact: ["name", "email"], deal: ["amount"], account: ["name"] }
  const savedFieldConfig = iparam.fieldConfig || {};
  await restoreFieldConfig(savedFieldConfig);
}

/**
 * postConfigs — called by the platform when saving iparams.
 * Returns the full configuration object to be persisted.
 *
 * @returns {Object} Configuration to store
 */
function postConfigs() {
  const dataToStore = {
    salesDomain: freshsalesDomainField.value,
    salesApikey: freshsalesApikeyField.value,
    fieldConfig: collectSelectedFields(),
  };
  console.log("post config", dataToStore);
  return dataToStore;
}

// ─────────────────────────────────────────────
// Config tab — core functions
// ─────────────────────────────────────────────

/**
 * renderEntityFields — fetches field metadata (uses cache on re-check) and
 * renders fw-checkbox elements inside the given container.
 * If ENABLE_FIELD_TOGGLE is true, also injects a toggle button into the
 * entity row after the first successful load.
 *
 * @param {string}   entityKey  - "contact" | "deal" | "account"
 * @param {Element}  container  - DOM element to render field checkboxes into
 * @param {Element}  loader     - Loader label element
 * @param {Element}  errorEl    - Error label element
 * @param {Function} fetchFn    - API fetch function for this entity
 */
async function renderEntityFields(entityKey, container, loader, errorEl, fetchFn) {
  // Cache hit — fields already rendered; respect current collapsed state
  if (fieldCache[entityKey] !== null) {
    if (!fieldListCollapsed[entityKey]) {
      showElement(container);
    }
    return;
  }

  // Show loader, hide any stale error
  showElement(loader);
  hideElement(errorEl);

  try {
    const fields = await fetchFn();

    // Hide loader once response arrives
    hideElement(loader);

    if (!fields || fields.length === 0) {
      errorEl.innerText = "No fields found for this entity.";
      showElement(errorEl);
      return;
    }

    // Cache to avoid re-fetching on uncheck → recheck
    fieldCache[entityKey] = fields;

    // Clear any stale rendered checkboxes
    container.innerHTML = "";

    // Render one fw-checkbox per field:
    // - data-field-name  → backend `name` (stored on save)
    // - innerText        → human-readable `label` (shown in UI)
    fields.forEach((field) => {
      const checkbox = document.createElement("fw-checkbox");
      checkbox.setAttribute("data-field-name", field.name);
      checkbox.innerText = field.label;
      // Any individual field selection change resets the config save state
      checkbox.addEventListener("fwChange", resetConfigSaveState);
      container.appendChild(checkbox);
    });

    // Inject toggle button into the entity row (only once, only if flag is on)
    if (ENABLE_FIELD_TOGGLE) {
      injectToggleButton(entityKey, container);
    }

    // Reset collapsed state to expanded on first load
    fieldListCollapsed[entityKey] = false;
    showElement(container);
  } catch (error) {
    console.log(`Error rendering ${entityKey} fields`, error);
    hideElement(loader);
    showElement(errorEl);
  }
}

/**
 * injectToggleButton — creates and inserts a chevron toggle button into the
 * entity row for the given entityKey. Skips if one already exists.
 * Clicking the button toggles the field list open/closed.
 *
 * @param {string}  entityKey - "contact" | "deal" | "account"
 * @param {Element} container - The fields container element to toggle
 */
function injectToggleButton(entityKey, container) {
  const entityRow = document.getElementById(`entity-row-${entityKey}`);
  if (!entityRow) return;

  // Avoid duplicate injection
  if (entityRow.querySelector(".field-toggle-btn")) return;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "field-toggle-btn";
  toggleBtn.setAttribute("aria-label", `Toggle ${entityKey} fields`);
  toggleBtn.innerHTML = `<fw-icon name="chevron-down" size="12"></fw-icon>`;

  toggleBtn.addEventListener("click", () => {
    fieldListCollapsed[entityKey] = !fieldListCollapsed[entityKey];

    if (fieldListCollapsed[entityKey]) {
      hideElement(container);
      toggleBtn.classList.add("collapsed");
    } else {
      showElement(container);
      toggleBtn.classList.remove("collapsed");
    }
  });

  entityRow.appendChild(toggleBtn);
}

/**
 * collectSelectedFields — reads checked state of all field checkboxes
 * across Contact, Deal, and Account containers.
 *
 * @returns {Object} e.g. { contact: ["name", "email"], deal: [], account: ["name"] }
 */
function collectSelectedFields() {
  return {
    contact: getCheckedFieldNames(contactFieldsContainer, entityContactCheckbox),
    deal:    getCheckedFieldNames(dealFieldsContainer, entityDealCheckbox),
    account: getCheckedFieldNames(accountFieldsContainer, entityAccountCheckbox),
  };
}

/**
 * getCheckedFieldNames — returns backend field names for all checked
 * fw-checkbox elements inside a container.
 * Returns empty array if the parent entity checkbox is unchecked.
 *
 * @param {Element} container      - Fields container element
 * @param {Element} entityCheckbox - Parent entity fw-checkbox element
 * @returns {string[]}
 */
function getCheckedFieldNames(container, entityCheckbox) {
  if (!entityCheckbox.checked) return [];
  const checkboxes = container.querySelectorAll("fw-checkbox");
  const selected = [];
  checkboxes.forEach((cb) => {
    if (cb.checked) {
      selected.push(cb.getAttribute("data-field-name"));
    }
  });
  return selected;
}

/**
 * saveConfiguration — collects field selections and persists config.
 * Shows success / warning / error toast feedback.
 * On success, marks the save button as saved.
 */
async function saveConfiguration() {
  try {
    const fieldConfig = collectSelectedFields();
    console.log("Saving field config", fieldConfig);

    // Warn if nothing is selected across all entities
    const hasSelection =
      fieldConfig.contact.length > 0 ||
      fieldConfig.deal.length > 0 ||
      fieldConfig.account.length > 0;

    if (!hasSelection) {
      toast.trigger({
        type: "warning",
        content: "Please select at least one field to sync.",
      });
      return;
    }

    validationChecklist.config = true;
    saveConfigButton.textContent = "Configuration Saved";
    saveConfigButton.disabled = true;

    toast.trigger({
      type: "success",
      content: "Configuration saved successfully.",
    });
  } catch (error) {
    console.log("Error saving configuration", error);
    toast.trigger({
      type: "error",
      content: "Failed to save configuration. Please try again.",
    });
  }
}

/**
 * restoreFieldConfig — during edit mode, pre-checks entity checkboxes,
 * fetches + renders fields, and pre-selects previously saved field names.
 *
 * @param {Object} savedFieldConfig - e.g. { contact: ["name"], deal: [], account: ["name"] }
 */
async function restoreFieldConfig(savedFieldConfig) {
  const entityRestoreMap = [
    {
      key:       "contact",
      checkbox:  entityContactCheckbox,
      container: contactFieldsContainer,
      loader:    contactLoader,
      errorEl:   contactError,
      fetchFn:   fetchAllContactFields,
      saved:     savedFieldConfig.contact || [],
    },
    {
      key:       "deal",
      checkbox:  entityDealCheckbox,
      container: dealFieldsContainer,
      loader:    dealLoader,
      errorEl:   dealError,
      fetchFn:   fetchAllDealsFields,
      saved:     savedFieldConfig.deal || [],
    },
    {
      key:       "account",
      checkbox:  entityAccountCheckbox,
      container: accountFieldsContainer,
      loader:    accountLoader,
      errorEl:   accountError,
      fetchFn:   fetchAllAccountsFields,
      saved:     savedFieldConfig.account || [],
    },
  ];

  for (const entity of entityRestoreMap) {
    // Skip entities with no saved selections
    if (!entity.saved || entity.saved.length === 0) continue;

    try {
      // Check the parent entity checkbox
      entity.checkbox.checked = true;

      // Fetch & render fields (uses cache if already loaded)
      await renderEntityFields(
        entity.key,
        entity.container,
        entity.loader,
        entity.errorEl,
        entity.fetchFn
      );

      // Pre-tick the previously saved field checkboxes
      preSelectFields(entity.container, entity.saved);
    } catch (error) {
      console.log(`Error restoring ${entity.key} config`, error);
    }
  }

  // Mark as saved after a successful restore
  saveConfigButton.textContent = "Configuration Saved";
  saveConfigButton.disabled = true;
  validationChecklist.config = true;
}

/**
 * preSelectFields — marks fw-checkbox elements as checked if their
 * data-field-name appears in the savedNames array.
 *
 * @param {Element}  container  - Fields container element
 * @param {string[]} savedNames - Array of backend field name strings
 */
function preSelectFields(container, savedNames) {
  if (!savedNames || savedNames.length === 0) return;
  const checkboxes = container.querySelectorAll("fw-checkbox");
  checkboxes.forEach((cb) => {
    if (savedNames.includes(cb.getAttribute("data-field-name"))) {
      cb.checked = true;
    }
  });
}

// ─────────────────────────────────────────────
// State reset helpers
// ─────────────────────────────────────────────

/**
 * resetFreshsalesValidation — resets the Freshsales validate button to its
 * default state when the user edits the domain or API key fields.
 */
function resetFreshsalesValidation() {
  freshsalesValidateButton.disabled = false;
  freshsalesValidateButton.innerText = "Validate";
  validationChecklist.freshsales = false;
}

/**
 * resetConfigSaveState — resets the Save Configuration button to its default
 * state whenever the user makes any change to entity or field selections.
 * Mirrors the same pattern used for Freshsales validation reset.
 */
function resetConfigSaveState() {
  saveConfigButton.textContent = "Save Configuration";
  saveConfigButton.disabled = false;
  validationChecklist.config = false;
}

// ─────────────────────────────────────────────
// UI helper functions
// Visibility is controlled via classList — the CSS file defines
// the "visible" modifier class for each element type.
// ─────────────────────────────────────────────

/**
 * showElement — adds the "visible" CSS class to reveal an element.
 * @param {Element} el
 */
function showElement(el) {
  if (!el) return;
  el.classList.add("visible");
}

/**
 * hideElement — removes the "visible" CSS class to hide an element.
 * @param {Element} el
 */
function hideElement(el) {
  if (!el) return;
  el.classList.remove("visible");
}

/**
 * hideFieldContainer — hides a fields container when the entity checkbox
 * is unchecked. Selections inside are preserved for when it re-opens.
 * @param {Element} container
 */
function hideFieldContainer(container) {
  hideElement(container);
}

/**
 * tooglePasswordVisiblity — toggles a password input between text/password types.
 * @param {Element} inputElement
 * @param {Element} icon
 */
function tooglePasswordVisiblity(inputElement, icon) {
  const input_type = inputElement.type;
  if (input_type === "password") {
    inputElement.type = "text";
    icon.name = "visible";
  } else {
    inputElement.type = "password";
    icon.name = "hidden";
  }
}

/**
 * removeProtocol — strips "https://" prefix from a URL string.
 * @param {string} url
 * @returns {string}
 */
function removeProtocol(url) {
  const protocol = "https://";
  if (url.includes(protocol)) {
    return url.split(protocol)[1];
  }
  return url;
}

function showInputError(element, errorMsg = "") {
  if (!element) return;
  if (errorMsg) element.errorText = errorMsg;
  element.state = "error";
}

function clearInputError(element) {
  if (!element) return;
  element.state = "normal";
}

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// ─────────────────────────────────────────────
// Freshsales validation
// ─────────────────────────────────────────────

/**
 * validateFreshsales — validates credentials by invoking getAllContactsFromSales.
 * On success, switches to the Config tab.
 */
async function validateFreshsales() {
  try {
    const domain = freshsalesDomainField?.value;
    const apikey = freshsalesApikeyField?.value;

    if (!domain) {
      freshsalesDomainField.setFocus();
      toast.trigger({ type: "error", content: "Please enter your domain." });
      return;
    }
    if (!apikey) {
      freshsalesApikeyField.setFocus();
      toast.trigger({ type: "error", content: "Please enter your API Key." });
      return;
    }

    const freshsalesDomain = removeProtocol(domain);
    await client.request.invokeTemplate("getAllContactsFromSales", {
      context: {
        domain: freshsalesDomain,
        apikey: apikey,
      },
    });

    if (!autoTabSwitch.freshsales) {
      tab.activeTabIndex = 1;
      autoTabSwitch.freshsales = true;
    }

    toast.trigger({
      type: "success",
      content: "Freshsales validated successfully",
    });

    freshsalesValidateButton.innerText = "Validated";
    freshsalesValidateButton.loading   = false;
    freshsalesValidateButton.disabled  = true;
    validationChecklist.freshsales     = true;
    console.log("validationChecklist - sales", validationChecklist);
  } catch (error) {
    validationChecklist.freshsales = false;
    console.log("Error in Freshsales validation", error);

    if (error.status === 403) {
      toast.trigger({ type: "error", content: "Invalid domain or API key" });
    } else if (error.errors) {
      toast.trigger({
        type: "error",
        content: "Domain must be in this format 'domain.myfreshworks.com'",
      });
    } else {
      const errorMsg = error?.message || "Invalid domain or API key";
      toast.trigger({ type: "error", content: errorMsg });
    }
  }
}

// ─────────────────────────────────────────────
// Field metadata fetch functions
// ─────────────────────────────────────────────

/**
 * fetchAllContactFields — fetches Contact field list from Freshsales.
 * @returns {Promise<Array>}
 */
async function fetchAllContactFields() {
  try {
    if (!freshsalesDomainField?.value) {
      toast.trigger({ type: "error", content: "Domain not found" });
      return [];
    }
    if (!freshsalesApikeyField?.value) {
      toast.trigger({ type: "error", content: "API key not found" });
      return [];
    }
    const contactFieldResponse = await client.request.invokeTemplate("getContactFields", {
      context: {
        domain: freshsalesDomainField?.value,
        apikey: freshsalesApikeyField?.value,
      },
    });
    const parsedResponse = JSON.parse(contactFieldResponse.response);
    return parsedResponse?.fields || [];
  } catch (error) {
    console.log("Error in fetching contact fields", error);
    throw error;
  }
}

/**
 * fetchAllDealsFields — fetches Deal field list from Freshsales.
 * @returns {Promise<Array>}
 */
async function fetchAllDealsFields() {
  try {
    if (!freshsalesDomainField?.value) {
      toast.trigger({ type: "error", content: "Domain not found" });
      return [];
    }
    if (!freshsalesApikeyField?.value) {
      toast.trigger({ type: "error", content: "API key not found" });
      return [];
    }
    const dealsFieldResponse = await client.request.invokeTemplate("getDealsFields", {
      context: {
        domain: freshsalesDomainField?.value,
        apikey: freshsalesApikeyField?.value,
      },
    });
    const parsedResponse = JSON.parse(dealsFieldResponse.response);
    return parsedResponse?.fields || [];
  } catch (error) {
    console.log("Error in fetching deals fields", error);
    throw error;
  }
}

/**
 * fetchAllAccountsFields — fetches Account field list from Freshsales.
 * @returns {Promise<Array>}
 */
async function fetchAllAccountsFields() {
  try {
    if (!freshsalesDomainField?.value) {
      toast.trigger({ type: "error", content: "Domain not found" });
      return [];
    }
    if (!freshsalesApikeyField?.value) {
      toast.trigger({ type: "error", content: "API key not found" });
      return [];
    }
    const accountsFieldResponse = await client.request.invokeTemplate("getAccountsFields", {
      context: {
        domain: freshsalesDomainField?.value,
        apikey: freshsalesApikeyField?.value,
      },
    });
    const parsedResponse = JSON.parse(accountsFieldResponse.response);
    return parsedResponse?.fields || [];
  } catch (error) {
    console.log("Error in fetching accounts fields", error);
    throw error;
  }
}