const purchaseOrders = {

    // =====================================================
    // GOLD 18K + GOLD RING
    // =====================================================

    gold18Ring: {

        supplier: 'Aniket Sarkar',

        status: 'COMPLETED',

        remarks:
            'Automation test - Gold 18K Ring',

        // Purchase Order
        itemType: 'Gold',

        itemPurity: '18K',

        itemCategory: 'Gold Ring',

        quantity: 1,

        weight: 10,


        // -------------------------------------------------
        // Metal creation - to be used later
        // -------------------------------------------------

        metalType: 'gold18',

        metalCategory: 'goldRing',

        uom: 'Grams',

        grossWeight: 10,

        netWeight: 10,

        grossPurchasePrice: 10000,

        netPurchasePrice: 10000,

        makingCharge: 500,

        image: 'gold18-ring.jpeg'

    },


    // =====================================================
    // GOLD 20K + BALA
    // =====================================================

    gold20Bala: {

        supplier: 'Aniket Sarkar',

        status: 'COMPLETED',

        remarks:
            'Automation test - Gold 20K Bala',

        itemType: 'Gold',

        itemPurity: '20K',

        itemCategory: 'Bala',

        quantity: 1,

        weight: 12,


        metalType: 'gold20',

        metalCategory: 'bala',

        uom: 'Grams',

        grossWeight: 12,

        netWeight: 12,

        grossPurchasePrice: 10000,

        netPurchasePrice: 10000,

        makingCharge: 500,

        image: 'gold20-bala.jpeg'

    },


    // =====================================================
    // GOLD 22K + CHAIN
    // =====================================================

    gold22Chain: {

        supplier: 'Aniket Sarkar',

        status: 'COMPLETED',

        remarks:
            'Automation test - Gold 22K Chain',

        itemType: 'Gold',

        itemPurity: '22K',

        itemCategory: 'Chain',

        quantity: 1,

        weight: 15,


        metalType: 'gold22',

        metalCategory: 'chain',

        uom: 'Grams',

        grossWeight: 15,

        netWeight: 15,

        grossPurchasePrice: 10000,

        netPurchasePrice: 10000,

        makingCharge: 500,

        image: 'gold22-chain.jpeg'

    },


    // =====================================================
    // GOLD 24K + RAW GOLD
    // =====================================================

    gold24Raw: {

        supplier: 'Aniket Sarkar',

        status: 'COMPLETED',

        remarks:
            'Automation test - Gold 24K Raw',

        itemType: 'Gold',

        itemPurity: '24K',

        itemCategory: 'Raw Gold',

        quantity: 1,

        weight: 20,


        metalType: 'gold24',

        metalCategory: 'rawGold',

        uom: 'Grams',

        grossWeight: 20,

        netWeight: 20,

        grossPurchasePrice: 10000,

        netPurchasePrice: 10000,

        makingCharge: 0,

        image: 'gold24-raw.jpeg'

    },


    // =====================================================
    // SILVER 1GM + GOLD RING
    // =====================================================

    silverRing: {

        supplier: 'Aniket Sarkar',

        status: 'COMPLETED',

        remarks:
            'Automation test - Silver Ring',

        itemType: 'Silver',

        itemPurity: '1GM',

        itemCategory: 'Gold Ring',

        quantity: 1,

        weight: 10,


        metalType: 'silver',

        metalCategory: 'goldRing',

        uom: 'Grams',

        grossWeight: 10,

        netWeight: 10,

        grossPurchasePrice: 10000,

        netPurchasePrice: 10000,

        makingCharge: 200,

        image: 'silver-ring.jpeg'

    }

};

export default purchaseOrders;