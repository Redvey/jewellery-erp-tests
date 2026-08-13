import { expect } from '@playwright/test';

const DEFAULT_TIMEOUT = 15000;

class PurchaseOrderPage {

    constructor(page) {
        this.page = page;
    }


    // ============================================================
    // FORM SCOPING — REVISED
    // ============================================================
    //
    // Previous version scoped every field via:
    //   page.locator('form').filter({ has: heading 'Purchase Details' })
    // This assumed the creation drawer was a <form> element. It is
    // NOT — confirmed against raw DOM (see purchase-order.spec.js
    // failure on 2026-08-13): the Supplier/Remarks ancestors are
    // plain <div>s. That locator always matched zero elements,
    // which is why every field derived from it timed out.
    //
    // There is no dialog/drawer wrapper element visible in the DOM
    // fragment we have either, so there's nothing reliable to scope
    // to at the container level. Instead, each field below is
    // targeted individually using whatever is actually stable for
    // it — id, name attribute, or table position — per the
    // confirmation notes on each getter.
    //
    // The accessibility (role) snapshot taken while the drawer is
    // open shows no second Supplier/Status/table — consistent with
    // MUI marking the background inert/aria-hidden while its Drawer
    // is open. That means role-based locators for Status and Save
    // are *currently* safe from colliding with the list page, but
    // this hasn't been confirmed against a snapshot where the list
    // is actually in the tree — flagged below.
    // ============================================================


    // ============================================================
    // ADD BUTTON
    // ============================================================
    //
    // The Add button is an icon-only MUI IconButton containing a
    // lucide-circle-plus SVG. It has no accessible text name so
    // getByRole('button', { name: 'Add' }) will never match it.
    //
    // We target the SVG class, which is stable (it comes from the
    // lucide icon library, not from React's generated IDs).
    // Scoped to <main> to exclude any toolbar buttons outside the
    // main content area.
    // ============================================================

    get _addButton() {
        return this.page.locator(
            'main button:has(svg.lucide-circle-plus)'
        );
    }


    // ============================================================
    // SUPPLIER — CONFIRMED
    // ============================================================
    // Raw DOM shows a literal id="supplier" on the input. No
    // scoping needed — ids are unique by spec.
    // ============================================================

    get _supplier() {
        return this.page.locator('#supplier');
    }


    // ============================================================
    // STATUS — UNVERIFIED SCOPING, FLAG FOR FOLLOW-UP
    // ============================================================
    // No id on this field in the DOM we have. Using role/name.
    // The list page has its own Status filter combobox with the
    // same accessible name — this is only safe right now because
    // the drawer's open-state snapshot shows just one "Status"
    // combobox in the tree (background is presumably inert while
    // the drawer is open). If this ever starts matching 2 elements
    // (strict-mode violation), pull the DOM for the Status input
    // and give it the same id-based fix as Supplier/Remarks.
    // ============================================================

    get _status() {
        return this.page.getByRole('combobox', { name: 'Status' });
    }


    // ============================================================
    // REMARKS — CONFIRMED
    // ============================================================
    // Raw DOM shows id="remarks" / name="remarks" with a matching
    // <label for="remarks">. No scoping needed.
    // ============================================================

    get _remarks() {
        return this.page.locator('#remarks');
    }


    // ============================================================
    // ITEM TYPE / PURITY / CATEGORY — CONFIRMED VIA TABLE POSITION
    // ============================================================
    //
    // Confirmed via the role snapshot: these are unnamed comboboxes
    // living inside the "Purchase Details" table, one per column,
    // in the row for line item 1. Column order per the table's own
    // header row is: Sr No. | itemType | itemPurity | itemCategory
    // | quantity | weight | ACT.
    //
    // getByRole('row') across the table includes the header row, so
    // .nth(1) is the first data row (index 0 is the header).
    // ============================================================

    get _purchaseDetailsTable() {
        return this.page
            .getByRole('table')
            .filter({ has: this.page.getByRole('columnheader', { name: 'itemType' }) });
    }

    get _firstItemRow() {
        return this._purchaseDetailsTable.getByRole('row').nth(1);
    }

    get _itemType() {
        return this._firstItemRow.getByRole('combobox').nth(0);
    }

    get _itemPurity() {
        return this._firstItemRow.getByRole('combobox').nth(1);
    }

    get _itemCategory() {
        return this._firstItemRow.getByRole('combobox').nth(2);
    }


    // ============================================================
    // QUANTITY / WEIGHT — CONFIRMED (unchanged)
    // ============================================================
    // name attributes are explicitly set by the app — stable, and
    // already row-specific via the "purchaseDetails.0.*" index.
    // ============================================================

    get _quantity() {
        return this.page.locator('input[name="purchaseDetails.0.quantity"]');
    }

    get _weight() {
        return this.page.locator('input[name="purchaseDetails.0.weight"]');
    }


    // ============================================================
    // SAVE BUTTON — UNVERIFIED SCOPING, FLAG FOR FOLLOW-UP
    // ============================================================
    // Exactly one "Save" button appears in the drawer-open snapshot,
    // positioned near the top of <main>, before the Supplier field.
    // Scoped to <main> to rule out any header/toolbar "Save" text
    // elsewhere. Same caveat as _status: unconfirmed against a
    // snapshot where the list page's own controls are in the tree.
    // ============================================================

    get _saveButton() {
        return this.page.locator('main').getByRole('button', { name: 'Save', exact: true });
    }


    // ============================================================
    // NAVIGATE TO PURCHASE ORDER LIST
    // ============================================================
    // Assumes the user is already on the dashboard.
    // Opens the Purchase sidebar group and clicks Purchase Order.
    //
    // The link click and the URL wait are started together via
    // Promise.all so there's no gap between "click fires" and
    // "we start waiting" where a fast navigation could complete
    // before the wait even attaches.
    // ============================================================

    async openPurchaseOrderList() {

        await this.page.locator('#purchase-button').click();

        const purchaseOrderLink = this.page.getByRole('link', {
            name: 'Purchase Order',
            exact: true
        });

        await expect(purchaseOrderLink).toBeVisible({ timeout: DEFAULT_TIMEOUT });

        await Promise.all([
            this.page.waitForURL(/purchase-order/, { timeout: DEFAULT_TIMEOUT }),
            purchaseOrderLink.click()
        ]);

        // Confirm the list table is rendered before proceeding
        await expect(this.page.getByRole('table')).toBeVisible({ timeout: DEFAULT_TIMEOUT });
    }


    // ============================================================
    // CLICK ADD
    // ============================================================
    // Opens the PO creation drawer. Waits for the Supplier* input
    // to confirm the drawer is ready before returning.
    // ============================================================

    async clickAdd() {

        await expect(this._addButton).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await this._addButton.click();

        // The Supplier* input appearing is the signal that the
        // creation drawer has fully rendered.
        await expect(this._supplier).toBeVisible({ timeout: DEFAULT_TIMEOUT });
    }


    // ============================================================
    // SELECT SUPPLIER
    // ============================================================

    async selectSupplier(supplier) {

        await this._supplier.click();

        const option = this.page.getByRole('option', {
            name: supplier,
            exact: true
        });

        await expect(option).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await option.click();
    }


    // ============================================================
    // SELECT STATUS
    // ============================================================

    async selectStatus(status) {

        await this._status.click();

        const option = this.page.getByRole('option', {
            name: status,
            exact: true
        });

        await expect(option).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await option.click();
    }


    // ============================================================
    // FILL REMARKS
    // ============================================================

    async fillRemarks(remarks) {
        await expect(this._remarks).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await this._remarks.fill(remarks);
    }


    // ============================================================
    // SELECT ITEM TYPE
    // ============================================================
    // Options confirmed: Gold, Silver
    // ============================================================

    async selectItemType(itemType) {

        await this._itemType.click();

        const option = this.page.getByRole('option', {
            name: itemType,
            exact: true
        });

        await expect(option).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await option.click();
    }


    // ============================================================
    // SELECT ITEM PURITY
    // ============================================================
    // Options confirmed: 1GM, 18K, 20K, 22K, 24K
    // ============================================================

    async selectItemPurity(itemPurity) {

        await this._itemPurity.click();

        const option = this.page.getByRole('option', {
            name: itemPurity,
            exact: true
        });

        await expect(option).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await option.click();
    }


    // ============================================================
    // SELECT ITEM CATEGORY
    // ============================================================
    // Options confirmed: Bala, Chain, Gold Ring, Raw Gold
    // ============================================================

    async selectItemCategory(itemCategory) {

        await this._itemCategory.click();

        const option = this.page.getByRole('option', {
            name: itemCategory,
            exact: true
        });

        await expect(option).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await option.click();
    }


    // ============================================================
    // FILL QUANTITY
    // ============================================================

    async fillQuantity(quantity) {
        await expect(this._quantity).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await this._quantity.fill(String(quantity));
    }


    // ============================================================
    // FILL WEIGHT
    // ============================================================

    async fillWeight(weight) {
        await expect(this._weight).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await this._weight.fill(String(weight));
    }


    // ============================================================
    // SAVE
    // ============================================================
    //
    // The drawer doesn't change the URL, so URL is not a valid save
    // signal (see prior fix). With the <form>-based scoping gone,
    // "form hidden" is no longer available as the closure check
    // either. Instead we wait for the Supplier field — the most
    // reliable marker of the drawer being open — to disappear from
    // the DOM. If a validation or network error keeps the drawer
    // open, this throws here, at the point of failure.
    // ============================================================

    async save() {
        await expect(this._saveButton).toBeVisible({ timeout: DEFAULT_TIMEOUT });
        await this._saveButton.click();

        await expect(this._supplier).toBeHidden({ timeout: DEFAULT_TIMEOUT });
    }


    // ============================================================
    // HIGH-LEVEL: CREATE PURCHASE ORDER
    // ============================================================
    //
    // Full end-to-end action: opens the drawer, fills all fields,
    // and saves. The caller must have already navigated to the
    // PO list page (via openPurchaseOrderList()) before calling this.
    //
    // Data shape (from purchase-order-data.js):
    //   supplier, status, remarks,
    //   itemType, itemPurity, itemCategory,
    //   quantity, weight
    // ============================================================

    async createPurchaseOrder(item) {

        await this.clickAdd();

        await this.selectSupplier(item.supplier);
        await this.selectStatus(item.status);
        await this.fillRemarks(item.remarks);

        await this.selectItemType(item.itemType);
        await this.selectItemPurity(item.itemPurity);
        await this.selectItemCategory(item.itemCategory);

        await this.fillQuantity(item.quantity);
        await this.fillWeight(item.weight);

        await this.save();
    }


    // ============================================================
    // ASSERT LIST VISIBLE
    // ============================================================
    // Use after createPurchaseOrder() as the test-level check that
    // we're looking at a live list, not a stalled drawer. save()
    // already confirms the drawer closed; this confirms the list
    // underneath is rendered and interactive.
    // ============================================================

    async expectListVisible() {
        await expect(this.page.getByRole('table')).toBeVisible({ timeout: DEFAULT_TIMEOUT });
    }

}

export default PurchaseOrderPage;