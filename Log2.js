// Auto-generated audit log
export const auditLog = [
  {
    "invoiceNo": "IN00156292",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.245.201:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:55:50.409Z"
  },
  {
    "invoiceNo": "IN00156292",
    "action": "transaction",
    "request": {
      "url": "http://41.90.245.201:8086/api/v3/transactions/0090972440000406533"
    },
    "response": {
      "messages": "Success",
      "items": [
        {
          "name": "MeatySoupBones,5kgs",
          "totalAmount": 2000,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 1925.02,
          "quantity": 1
        },
        {
          "name": "BeefBrawn-Sliced1kg",
          "totalAmount": 1080,
          "quantity": 1
        },
        {
          "name": "StreakyBacon1kg",
          "totalAmount": 8199.98,
          "quantity": 1
        },
        {
          "name": "Frankfurters500gms(ex-long)",
          "totalAmount": 770.01,
          "quantity": 1
        },
        {
          "name": "SlicedSandwichBeef,1kg",
          "totalAmount": 1125,
          "quantity": 1
        },
        {
          "name": "BabySpareRibsperKg",
          "totalAmount": 1300,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "LocalBellySpareRibs/kg",
          "totalAmount": 1190,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 18750,
          "quantity": 1
        },
        {
          "name": "Pepperoni-sliced,1kg",
          "totalAmount": 18600.02,
          "quantity": 1
        },
        {
          "name": "DeliBoereworsSausages1kg",
          "totalAmount": 3500.01,
          "quantity": 1
        },
        {
          "name": "SpicyPorkSausages400gms",
          "totalAmount": 30499.88,
          "quantity": 1
        },
        {
          "name": "SpicyBeefSausages400gms",
          "totalAmount": 30499.88,
          "quantity": 1
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 6750.04,
          "quantity": 1
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 2275,
          "quantity": 1
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 1200.02,
          "quantity": 1
        },
        {
          "name": "ChickenBrawn-Sliced,200gms",
          "totalAmount": 10000.36,
          "quantity": 1
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "totalAmount": 20000.72,
          "quantity": 1
        },
        {
          "name": "PorkBrawn-Sliced,200gms",
          "totalAmount": 20000.72,
          "quantity": 1
        },
        {
          "name": "KadogoCollarBacon250gms",
          "totalAmount": 12500.16,
          "quantity": 1
        },
        {
          "name": "BeefChomaSausage,1kg",
          "totalAmount": 24000.16,
          "quantity": 1
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "totalAmount": 59999.84,
          "quantity": 1
        },
        {
          "name": "ClassicPorkSausages500gms",
          "totalAmount": 15249.94,
          "quantity": 1
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "totalAmount": 15249.94,
          "quantity": 1
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 12500.16,
          "quantity": 1
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "totalAmount": 66001.68,
          "quantity": 1
        },
        {
          "name": "PorkSausagesCatering1kg",
          "totalAmount": 17699.98,
          "quantity": 1
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 117999.84,
          "quantity": 1
        },
        {
          "name": "RetailBeefSmokies900gms",
          "totalAmount": 24999.74,
          "quantity": 1
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 727494.01,
          "quantity": 1
        }
      ]
    },
    "timestamp": "2025-08-30T11:56:06.174Z"
  },
  {
    "invoiceNo": "IN00156292",
    "action": "validation",
    "request": {
      "step": "amountMatch",
      "totalAmount": 1273362.1099999999,
      "invoiceAmount": 0
    },
    "response": {
      "ok": true
    },
    "timestamp": "2025-08-30T11:56:06.182Z"
  },
  {
    "invoiceNo": "IN00156292",
    "action": "creditNote:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 1,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "MeatySoupBones,5kgs",
          "totalAmount": 2000,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 1925.02
        },
        {
          "name": "BeefBrawn-Sliced1kg",
          "totalAmount": 1080
        },
        {
          "name": "StreakyBacon1kg",
          "totalAmount": 8199.98
        },
        {
          "name": "Frankfurters500gms(ex-long)",
          "totalAmount": 770.01
        },
        {
          "name": "SlicedSandwichBeef,1kg",
          "totalAmount": 1125
        },
        {
          "name": "BabySpareRibsperKg",
          "totalAmount": 1300,
          "hsCode": "0019.11.00"
        },
        {
          "name": "LocalBellySpareRibs/kg",
          "totalAmount": 1190,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 18750
        },
        {
          "name": "Pepperoni-sliced,1kg",
          "totalAmount": 18600.02
        },
        {
          "name": "DeliBoereworsSausages1kg",
          "totalAmount": 3500.01
        },
        {
          "name": "SpicyPorkSausages400gms",
          "totalAmount": 30499.88
        },
        {
          "name": "SpicyBeefSausages400gms",
          "totalAmount": 30499.88
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 6750.04
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 2275
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 1200.02
        },
        {
          "name": "ChickenBrawn-Sliced,200gms",
          "totalAmount": 10000.36
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "totalAmount": 20000.72
        },
        {
          "name": "PorkBrawn-Sliced,200gms",
          "totalAmount": 20000.72
        },
        {
          "name": "KadogoCollarBacon250gms",
          "totalAmount": 12500.16
        },
        {
          "name": "BeefChomaSausage,1kg",
          "totalAmount": 24000.16
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "totalAmount": 59999.84
        },
        {
          "name": "ClassicPorkSausages500gms",
          "totalAmount": 15249.94
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "totalAmount": 15249.94
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 12500.16
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "totalAmount": 66001.68
        },
        {
          "name": "PorkSausagesCatering1kg",
          "totalAmount": 17699.98
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 117999.84
        },
        {
          "name": "RetailBeefSmokies900gms",
          "totalAmount": 24999.74
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 727494.01
        }
      ],
      "relevantNumber": "0090972440000406533"
    },
    "response": {},
    "timestamp": "2025-08-30T11:56:06.184Z"
  },
  {
    "invoiceNo": "IN00156292",
    "action": "creditNote:response",
    "request": {},
    "response": {
      "DateTime": "2025-08-30T14:56:19.000",
      "invoiceExtension": "CREDIT NOTE",
      "relevantNumber": "0090972440000406533",
      "mtn": "0090972440000423018",
      "verificationUrl": "https://itax.kra.go.ke/KRA-Portal/invoiceChk.htm?actionCode=loadPage&invoiceNo=0090972440000423018",
      "messages": "Success",
      "totalAmount": 1273362.11,
      "msn": "KRAMW009202208097244"
    },
    "timestamp": "2025-08-30T11:56:23.099Z"
  },
  {
    "invoiceNo": "IN00156292",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.245.201:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:56:26.351Z"
  },
  {
    "invoiceNo": "IN00156292",
    "action": "newInvoice:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 0,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "MeatySoupBones,5kgs",
          "quantity": 1,
          "unitPrice": 2000,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "quantity": 1,
          "unitPrice": 1925.02
        },
        {
          "name": "BeefBrawn-Sliced1kg",
          "quantity": 1,
          "unitPrice": 1080
        },
        {
          "name": "StreakyBacon1kg",
          "quantity": 1,
          "unitPrice": 8199.98
        },
        {
          "name": "Frankfurters500gms(ex-long)",
          "quantity": 1,
          "unitPrice": 770.01
        },
        {
          "name": "SlicedSandwichBeef,1kg",
          "quantity": 1,
          "unitPrice": 1125
        },
        {
          "name": "BabySpareRibsperKg",
          "quantity": 1,
          "unitPrice": 1300,
          "hsCode": "0019.11.00"
        },
        {
          "name": "LocalBellySpareRibs/kg",
          "quantity": 1,
          "unitPrice": 1190,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBacon1kg",
          "quantity": 1,
          "unitPrice": 18750
        },
        {
          "name": "Pepperoni-sliced,1kg",
          "quantity": 1,
          "unitPrice": 18600.02
        },
        {
          "name": "DeliBoereworsSausages1kg",
          "quantity": 1,
          "unitPrice": 3500.01
        },
        {
          "name": "SpicyPorkSausages400gms",
          "quantity": 1,
          "unitPrice": 30499.88
        },
        {
          "name": "SpicyBeefSausages400gms",
          "quantity": 1,
          "unitPrice": 30499.88
        },
        {
          "name": "PorkChipolatas200gms",
          "quantity": 1,
          "unitPrice": 6750.04
        },
        {
          "name": "CollarBacon400gms",
          "quantity": 1,
          "unitPrice": 2275
        },
        {
          "name": "CollarBacon100gms",
          "quantity": 1,
          "unitPrice": 1200.02
        },
        {
          "name": "ChickenBrawn-Sliced,200gms",
          "quantity": 1,
          "unitPrice": 10000.36
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "quantity": 1,
          "unitPrice": 20000.72
        },
        {
          "name": "PorkBrawn-Sliced,200gms",
          "quantity": 1,
          "unitPrice": 20000.72
        },
        {
          "name": "KadogoCollarBacon250gms",
          "quantity": 1,
          "unitPrice": 12500.16
        },
        {
          "name": "BeefChomaSausage,1kg",
          "quantity": 1,
          "unitPrice": 24000.16
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "quantity": 1,
          "unitPrice": 59999.84
        },
        {
          "name": "ClassicPorkSausages500gms",
          "quantity": 1,
          "unitPrice": 15249.94
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "quantity": 1,
          "unitPrice": 15249.94
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "quantity": 1,
          "unitPrice": 12500.16
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "quantity": 1,
          "unitPrice": 66001.68
        },
        {
          "name": "PorkSausagesCatering1kg",
          "quantity": 1,
          "unitPrice": 17699.98
        },
        {
          "name": "BeefSausageCatering1Kg",
          "quantity": 1,
          "unitPrice": 117999.84
        },
        {
          "name": "RetailBeefSmokies900gms",
          "quantity": 1,
          "unitPrice": 24999.74
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "quantity": 1,
          "unitPrice": 727494.01
        }
      ],
      "lines": [
        {
          "lineType": "Text",
          "alignment": "boldcenter",
          "format": "Bold",
          "value": "Thanksforyourbusiness!"
        }
      ],
      "payment": [
        {
          "amount": 1273362,
          "paymentType": "CASH"
        }
      ],
      "TraderSystemInvoiceNumber": "IN00156292",
      "buyer": {
        "buyerName": "Able God Wholesalers",
        "pinOfBuyer": "P051612941B"
      }
    },
    "response": {},
    "timestamp": "2025-08-30T11:56:26.354Z"
  },
  {
    "invoiceNo": "IN00156292",
    "action": "newInvoice:response",
    "request": {},
    "response": {
      "error": "socket hang up"
    },
    "timestamp": "2025-08-30T11:56:26.357Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:56:27.298Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "transaction",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/transactions/0090541490000459519"
    },
    "response": {
      "messages": "Success",
      "items": [
        {
          "name": "DanishPorkHotdogs,500gms",
          "totalAmount": 1375.01,
          "quantity": 1
        },
        {
          "name": "BeefViennas1kg(ExtraLong)",
          "totalAmount": 4000.03,
          "quantity": 1
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 3850.04,
          "quantity": 1
        },
        {
          "name": "ChickenBurger400gms",
          "totalAmount": 1325,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBrawn-Sliced500gms",
          "totalAmount": 510,
          "quantity": 1
        },
        {
          "name": "PorkBrawn-Sliced,500gms",
          "totalAmount": 510.01,
          "quantity": 1
        },
        {
          "name": "BeefBrawn-Sliced1kg",
          "totalAmount": 1079.99,
          "quantity": 1
        },
        {
          "name": "PorkBrawn-Sliced,200gms",
          "totalAmount": 500.03,
          "quantity": 1
        },
        {
          "name": "Frankfurters500gms(ex-long)",
          "totalAmount": 1925.02,
          "quantity": 1
        },
        {
          "name": "MincedBeef(HighGrade),Kg",
          "totalAmount": 5150,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BaconPieces1kg",
          "totalAmount": 5591.2,
          "quantity": 1
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 9375,
          "quantity": 1
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 6499.48,
          "quantity": 1
        },
        {
          "name": "SpicyPorkSausagesV/P1kg",
          "totalAmount": 1800,
          "quantity": 1
        },
        {
          "name": "BeefChipolatas200gms",
          "totalAmount": 6750.04,
          "quantity": 1
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 2700.01,
          "quantity": 1
        },
        {
          "name": "BeefChomaSausage,1kg",
          "totalAmount": 4000.03,
          "quantity": 1
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "totalAmount": 30499.88,
          "quantity": 1
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "totalAmount": 11000.28,
          "quantity": 1
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 117999.84,
          "quantity": 1
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 244997.8,
          "quantity": 1
        }
      ]
    },
    "timestamp": "2025-08-30T11:56:48.984Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "validation",
    "request": {
      "step": "amountMatch",
      "totalAmount": 461438.69,
      "invoiceAmount": 0
    },
    "response": {
      "ok": true
    },
    "timestamp": "2025-08-30T11:56:48.985Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "creditNote:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 1,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "DanishPorkHotdogs,500gms",
          "totalAmount": 1375.01
        },
        {
          "name": "BeefViennas1kg(ExtraLong)",
          "totalAmount": 4000.03
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 3850.04
        },
        {
          "name": "ChickenBurger400gms",
          "totalAmount": 1325,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBrawn-Sliced500gms",
          "totalAmount": 510
        },
        {
          "name": "PorkBrawn-Sliced,500gms",
          "totalAmount": 510.01
        },
        {
          "name": "BeefBrawn-Sliced1kg",
          "totalAmount": 1079.99
        },
        {
          "name": "PorkBrawn-Sliced,200gms",
          "totalAmount": 500.03
        },
        {
          "name": "Frankfurters500gms(ex-long)",
          "totalAmount": 1925.02
        },
        {
          "name": "MincedBeef(HighGrade),Kg",
          "totalAmount": 5150,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BaconPieces1kg",
          "totalAmount": 5591.2
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 9375
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 6499.48
        },
        {
          "name": "SpicyPorkSausagesV/P1kg",
          "totalAmount": 1800
        },
        {
          "name": "BeefChipolatas200gms",
          "totalAmount": 6750.04
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 2700.01
        },
        {
          "name": "BeefChomaSausage,1kg",
          "totalAmount": 4000.03
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "totalAmount": 30499.88
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "totalAmount": 11000.28
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 117999.84
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 244997.8
        }
      ],
      "relevantNumber": "0090541490000459519"
    },
    "response": {},
    "timestamp": "2025-08-30T11:56:48.986Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "creditNote:response",
    "request": {},
    "response": {
      "DateTime": "2025-08-30T14:57:09.000",
      "invoiceExtension": "CREDIT NOTE",
      "relevantNumber": "0090541490000459519",
      "mtn": "0090541490000469266",
      "verificationUrl": "https://itax.kra.go.ke/KRA-Portal/invoiceChk.htm?actionCode=loadPage&invoiceNo=0090541490000469266",
      "messages": "Success",
      "totalAmount": 461438.69,
      "msn": "KRAMW009202207054149"
    },
    "timestamp": "2025-08-30T11:57:11.836Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:57:15.255Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "newInvoice:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 0,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "DanishPorkHotdogs,500gms",
          "quantity": 1,
          "unitPrice": 1375.01
        },
        {
          "name": "BeefViennas1kg(ExtraLong)",
          "quantity": 1,
          "unitPrice": 4000.03
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "quantity": 1,
          "unitPrice": 3850.04
        },
        {
          "name": "ChickenBurger400gms",
          "quantity": 1,
          "unitPrice": 1325,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBrawn-Sliced500gms",
          "quantity": 1,
          "unitPrice": 510
        },
        {
          "name": "PorkBrawn-Sliced,500gms",
          "quantity": 1,
          "unitPrice": 510.01
        },
        {
          "name": "BeefBrawn-Sliced1kg",
          "quantity": 1,
          "unitPrice": 1079.99
        },
        {
          "name": "PorkBrawn-Sliced,200gms",
          "quantity": 1,
          "unitPrice": 500.03
        },
        {
          "name": "Frankfurters500gms(ex-long)",
          "quantity": 1,
          "unitPrice": 1925.02
        },
        {
          "name": "MincedBeef(HighGrade),Kg",
          "quantity": 1,
          "unitPrice": 5150,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BaconPieces1kg",
          "quantity": 1,
          "unitPrice": 5591.2
        },
        {
          "name": "BeefBacon1kg",
          "quantity": 1,
          "unitPrice": 9375
        },
        {
          "name": "Nyamabite,125gms",
          "quantity": 1,
          "unitPrice": 6499.48
        },
        {
          "name": "SpicyPorkSausagesV/P1kg",
          "quantity": 1,
          "unitPrice": 1800
        },
        {
          "name": "BeefChipolatas200gms",
          "quantity": 1,
          "unitPrice": 6750.04
        },
        {
          "name": "PorkChipolatas200gms",
          "quantity": 1,
          "unitPrice": 2700.01
        },
        {
          "name": "BeefChomaSausage,1kg",
          "quantity": 1,
          "unitPrice": 4000.03
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "quantity": 1,
          "unitPrice": 30499.88
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "quantity": 1,
          "unitPrice": 11000.28
        },
        {
          "name": "BeefSausageCatering1Kg",
          "quantity": 1,
          "unitPrice": 117999.84
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "quantity": 1,
          "unitPrice": 244997.8
        }
      ],
      "lines": [
        {
          "lineType": "Text",
          "alignment": "boldcenter",
          "format": "Bold",
          "value": "Thanksforyourbusiness!"
        }
      ],
      "payment": [
        {
          "amount": 461439,
          "paymentType": "CASH"
        }
      ],
      "TraderSystemInvoiceNumber": "IN00157800",
      "buyer": {
        "buyerName": "Able God Wholesalers",
        "pinOfBuyer": "P051612941B"
      }
    },
    "response": {},
    "timestamp": "2025-08-30T11:57:15.257Z"
  },
  {
    "invoiceNo": "IN00157800",
    "action": "newInvoice:response",
    "request": {},
    "response": {
      "error": "socket hang up"
    },
    "timestamp": "2025-08-30T11:57:15.270Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:57:17.365Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "transaction",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/transactions/0090541490000460266"
    },
    "response": {
      "messages": "Success",
      "items": [
        {
          "name": "SandwichHam,200gms",
          "totalAmount": 1175.02,
          "quantity": 1
        },
        {
          "name": "FCLCaponFrozen1.2-1.5kg-SR",
          "totalAmount": 4914,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 9375.01,
          "quantity": 1
        },
        {
          "name": "BabyBoers-Beef500gms",
          "totalAmount": 2474.97,
          "quantity": 1
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 2274.99,
          "quantity": 1
        },
        {
          "name": "CollarBacon1kg",
          "totalAmount": 5999.99,
          "quantity": 1
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 1200.02,
          "quantity": 1
        },
        {
          "name": "ChickenSausages400gms",
          "totalAmount": 3049.99,
          "quantity": 1
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "totalAmount": 5999.98,
          "quantity": 1
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 12500.16,
          "quantity": 1
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 117999.84,
          "quantity": 1
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 734993.4,
          "quantity": 1
        }
      ]
    },
    "timestamp": "2025-08-30T11:57:41.401Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "validation",
    "request": {
      "step": "amountMatch",
      "totalAmount": 901957.37,
      "invoiceAmount": 0
    },
    "response": {
      "ok": true
    },
    "timestamp": "2025-08-30T11:57:41.402Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "creditNote:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 1,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "SandwichHam,200gms",
          "totalAmount": 1175.02
        },
        {
          "name": "FCLCaponFrozen1.2-1.5kg-SR",
          "totalAmount": 4914,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 9375.01
        },
        {
          "name": "BabyBoers-Beef500gms",
          "totalAmount": 2474.97
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 2274.99
        },
        {
          "name": "CollarBacon1kg",
          "totalAmount": 5999.99
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 1200.02
        },
        {
          "name": "ChickenSausages400gms",
          "totalAmount": 3049.99
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "totalAmount": 5999.98
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 12500.16
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 117999.84
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 734993.4
        }
      ],
      "relevantNumber": "0090541490000460266"
    },
    "response": {},
    "timestamp": "2025-08-30T11:57:41.403Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "creditNote:response",
    "request": {},
    "response": {
      "DateTime": "2025-08-30T14:58:04.000",
      "invoiceExtension": "CREDIT NOTE",
      "relevantNumber": "0090541490000460266",
      "mtn": "0090541490000469267",
      "verificationUrl": "https://itax.kra.go.ke/KRA-Portal/invoiceChk.htm?actionCode=loadPage&invoiceNo=0090541490000469267",
      "messages": "Success",
      "totalAmount": 901957.37,
      "msn": "KRAMW009202207054149"
    },
    "timestamp": "2025-08-30T11:58:06.490Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:58:10.554Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "newInvoice:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 0,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "SandwichHam,200gms",
          "quantity": 1,
          "unitPrice": 1175.02
        },
        {
          "name": "FCLCaponFrozen1.2-1.5kg-SR",
          "quantity": 1,
          "unitPrice": 4914,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefBacon1kg",
          "quantity": 1,
          "unitPrice": 9375.01
        },
        {
          "name": "BabyBoers-Beef500gms",
          "quantity": 1,
          "unitPrice": 2474.97
        },
        {
          "name": "CollarBacon400gms",
          "quantity": 1,
          "unitPrice": 2274.99
        },
        {
          "name": "CollarBacon1kg",
          "quantity": 1,
          "unitPrice": 5999.99
        },
        {
          "name": "CollarBacon100gms",
          "quantity": 1,
          "unitPrice": 1200.02
        },
        {
          "name": "ChickenSausages400gms",
          "quantity": 1,
          "unitPrice": 3049.99
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "quantity": 1,
          "unitPrice": 5999.98
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "quantity": 1,
          "unitPrice": 12500.16
        },
        {
          "name": "BeefSausageCatering1Kg",
          "quantity": 1,
          "unitPrice": 117999.84
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "quantity": 1,
          "unitPrice": 734993.4
        }
      ],
      "lines": [
        {
          "lineType": "Text",
          "alignment": "boldcenter",
          "format": "Bold",
          "value": "Thanksforyourbusiness!"
        }
      ],
      "payment": [
        {
          "amount": 901957,
          "paymentType": "CASH"
        }
      ],
      "TraderSystemInvoiceNumber": "IN00158660",
      "buyer": {
        "buyerName": "Able God Wholesalers",
        "pinOfBuyer": "P051612941B"
      }
    },
    "response": {},
    "timestamp": "2025-08-30T11:58:10.557Z"
  },
  {
    "invoiceNo": "IN00158660",
    "action": "newInvoice:response",
    "request": {},
    "response": {
      "error": "socket hang up"
    },
    "timestamp": "2025-08-30T11:58:10.599Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:58:11.474Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "transaction",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/transactions/0090541490000463884"
    },
    "response": {
      "messages": "Success",
      "items": [
        {
          "name": "FreshBeefBurger400gms",
          "totalAmount": 1325,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "StreakyBacon400gms",
          "totalAmount": 3099.98,
          "quantity": 1
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 19250.2,
          "quantity": 1
        },
        {
          "name": "SandwichHam,200gms",
          "totalAmount": 4700.09,
          "quantity": 1
        },
        {
          "name": "SmokedMiniBites500gms",
          "totalAmount": 13750.06,
          "quantity": 1
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 9749.22,
          "quantity": 1
        },
        {
          "name": "SpicyBeefSausages400gms",
          "totalAmount": 15249.94,
          "quantity": 1
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "totalAmount": 14999.96,
          "quantity": 1
        },
        {
          "name": "BeefChipolatas200gms",
          "totalAmount": 13500.08,
          "quantity": 1
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 13500.08,
          "quantity": 1
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 2274.99,
          "quantity": 1
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 6000.1,
          "quantity": 1
        },
        {
          "name": "ChickenBrawn-Sliced,200gms",
          "totalAmount": 10000.36,
          "quantity": 1
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "totalAmount": 10000.36,
          "quantity": 1
        },
        {
          "name": "ChickenSausages400gms",
          "totalAmount": 5800,
          "quantity": 1
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "totalAmount": 5900,
          "quantity": 1
        },
        {
          "name": "ClassicPorkSausages500gms",
          "totalAmount": 17400,
          "quantity": 1
        },
        {
          "name": "PorkSausagesCatering1kg",
          "totalAmount": 11799.98,
          "quantity": 1
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 406000,
          "quantity": 1
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 1224989,
          "quantity": 1
        }
      ]
    },
    "timestamp": "2025-08-30T11:58:39.246Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "validation",
    "request": {
      "step": "amountMatch",
      "totalAmount": 1809289.4,
      "invoiceAmount": 0
    },
    "response": {
      "ok": true
    },
    "timestamp": "2025-08-30T11:58:39.248Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "creditNote:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 1,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "FreshBeefBurger400gms",
          "totalAmount": 1325,
          "hsCode": "0019.11.00"
        },
        {
          "name": "StreakyBacon400gms",
          "totalAmount": 3099.98
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 19250.2
        },
        {
          "name": "SandwichHam,200gms",
          "totalAmount": 4700.09
        },
        {
          "name": "SmokedMiniBites500gms",
          "totalAmount": 13750.06
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 9749.22
        },
        {
          "name": "SpicyBeefSausages400gms",
          "totalAmount": 15249.94
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "totalAmount": 14999.96
        },
        {
          "name": "BeefChipolatas200gms",
          "totalAmount": 13500.08
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 13500.08
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 2274.99
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 6000.1
        },
        {
          "name": "ChickenBrawn-Sliced,200gms",
          "totalAmount": 10000.36
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "totalAmount": 10000.36
        },
        {
          "name": "ChickenSausages400gms",
          "totalAmount": 5800
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "totalAmount": 5900
        },
        {
          "name": "ClassicPorkSausages500gms",
          "totalAmount": 17400
        },
        {
          "name": "PorkSausagesCatering1kg",
          "totalAmount": 11799.98
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 406000
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 1224989
        }
      ],
      "relevantNumber": "0090541490000463884"
    },
    "response": {},
    "timestamp": "2025-08-30T11:58:39.249Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "creditNote:response",
    "request": {},
    "response": {
      "DateTime": "2025-08-30T14:59:05.000",
      "invoiceExtension": "CREDIT NOTE",
      "relevantNumber": "0090541490000463884",
      "mtn": "0090541490000469268",
      "verificationUrl": "https://itax.kra.go.ke/KRA-Portal/invoiceChk.htm?actionCode=loadPage&invoiceNo=0090541490000469268",
      "messages": "Success",
      "totalAmount": 1809289.4,
      "msn": "KRAMW009202207054149"
    },
    "timestamp": "2025-08-30T11:59:07.725Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "pinVerify",
    "request": {
      "url": "http://41.90.19.94:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:59:11.165Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "newInvoice:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 0,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "FreshBeefBurger400gms",
          "quantity": 1,
          "unitPrice": 1325,
          "hsCode": "0019.11.00"
        },
        {
          "name": "StreakyBacon400gms",
          "quantity": 1,
          "unitPrice": 3099.98
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "quantity": 1,
          "unitPrice": 19250.2
        },
        {
          "name": "SandwichHam,200gms",
          "quantity": 1,
          "unitPrice": 4700.09
        },
        {
          "name": "SmokedMiniBites500gms",
          "quantity": 1,
          "unitPrice": 13750.06
        },
        {
          "name": "Nyamabite,125gms",
          "quantity": 1,
          "unitPrice": 9749.22
        },
        {
          "name": "SpicyBeefSausages400gms",
          "quantity": 1,
          "unitPrice": 15249.94
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "quantity": 1,
          "unitPrice": 14999.96
        },
        {
          "name": "BeefChipolatas200gms",
          "quantity": 1,
          "unitPrice": 13500.08
        },
        {
          "name": "PorkChipolatas200gms",
          "quantity": 1,
          "unitPrice": 13500.08
        },
        {
          "name": "CollarBacon400gms",
          "quantity": 1,
          "unitPrice": 2274.99
        },
        {
          "name": "CollarBacon100gms",
          "quantity": 1,
          "unitPrice": 6000.1
        },
        {
          "name": "ChickenBrawn-Sliced,200gms",
          "quantity": 1,
          "unitPrice": 10000.36
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "quantity": 1,
          "unitPrice": 10000.36
        },
        {
          "name": "ChickenSausages400gms",
          "quantity": 1,
          "unitPrice": 5800
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "quantity": 1,
          "unitPrice": 5900
        },
        {
          "name": "ClassicPorkSausages500gms",
          "quantity": 1,
          "unitPrice": 17400
        },
        {
          "name": "PorkSausagesCatering1kg",
          "quantity": 1,
          "unitPrice": 11799.98
        },
        {
          "name": "BeefSausageCatering1Kg",
          "quantity": 1,
          "unitPrice": 406000
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "quantity": 1,
          "unitPrice": 1224989
        }
      ],
      "lines": [
        {
          "lineType": "Text",
          "alignment": "boldcenter",
          "format": "Bold",
          "value": "Thanksforyourbusiness!"
        }
      ],
      "payment": [
        {
          "amount": 1809289,
          "paymentType": "CASH"
        }
      ],
      "TraderSystemInvoiceNumber": "IN00163424",
      "buyer": {
        "buyerName": "Able God Wholesalers",
        "pinOfBuyer": "P051612941B"
      }
    },
    "response": {},
    "timestamp": "2025-08-30T11:59:11.168Z"
  },
  {
    "invoiceNo": "IN00163424",
    "action": "newInvoice:response",
    "request": {},
    "response": {
      "error": "socket hang up"
    },
    "timestamp": "2025-08-30T11:59:11.207Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "pinVerify",
    "request": {
      "url": "http://100.100.2.185:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T11:59:13.028Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "transaction",
    "request": {
      "url": "http://100.100.2.185:8086/api/v3/transactions/0090973860000000962"
    },
    "response": {
      "messages": "Success",
      "items": [
        {
          "name": "BeefChipolatas200gms",
          "totalAmount": 6750.04,
          "quantity": 1
        },
        {
          "name": "FCLCaponFrozen1.2-1.5kg-SR",
          "totalAmount": 12948,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefViennas250gms",
          "totalAmount": 4199.9,
          "quantity": 1
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 7700.08,
          "quantity": 1
        },
        {
          "name": "PorkBrawn-Sliced,500gms",
          "totalAmount": 1275.01,
          "quantity": 1
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 9375.01,
          "quantity": 1
        },
        {
          "name": "BeefSmokiesBazenga1Kg",
          "totalAmount": 23249.88,
          "quantity": 1
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 6499.48,
          "quantity": 1
        },
        {
          "name": "FreshBeefBurger400gms",
          "totalAmount": 6625,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "ChickenBurger400gms",
          "totalAmount": 6625,
          "quantity": 1,
          "hsCode": "0019.11.00"
        },
        {
          "name": "SpicyPorkSausagesV/P1kg",
          "totalAmount": 11999.96,
          "quantity": 1
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "totalAmount": 11999.97,
          "quantity": 1
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 9099.97,
          "quantity": 1
        },
        {
          "name": "BeefBacon200gms",
          "totalAmount": 22749.92,
          "quantity": 1
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 2400.04,
          "quantity": 1
        },
        {
          "name": "KadogoCollarBacon250gms",
          "totalAmount": 22000.56,
          "quantity": 1
        },
        {
          "name": "BeefChomaSausage,1kg",
          "totalAmount": 20000.14,
          "quantity": 1
        },
        {
          "name": "ChickenSausagesValuePackkg",
          "totalAmount": 29499.96,
          "quantity": 1
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "totalAmount": 56300.24,
          "quantity": 1
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "totalAmount": 58999.92,
          "quantity": 1
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 23000.48,
          "quantity": 1
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 406000,
          "quantity": 1
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 979991.2,
          "quantity": 1
        }
      ]
    },
    "timestamp": "2025-08-30T12:00:11.232Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "validation",
    "request": {
      "step": "amountMatch",
      "totalAmount": 1739289.76,
      "invoiceAmount": 0
    },
    "response": {
      "ok": true
    },
    "timestamp": "2025-08-30T12:00:11.233Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "creditNote:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 1,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "BeefChipolatas200gms",
          "totalAmount": 6750.04
        },
        {
          "name": "FCLCaponFrozen1.2-1.5kg-SR",
          "totalAmount": 12948,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefViennas250gms",
          "totalAmount": 4199.9
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "totalAmount": 7700.08
        },
        {
          "name": "PorkBrawn-Sliced,500gms",
          "totalAmount": 1275.01
        },
        {
          "name": "BeefBacon1kg",
          "totalAmount": 9375.01
        },
        {
          "name": "BeefSmokiesBazenga1Kg",
          "totalAmount": 23249.88
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 6499.48
        },
        {
          "name": "FreshBeefBurger400gms",
          "totalAmount": 6625,
          "hsCode": "0019.11.00"
        },
        {
          "name": "ChickenBurger400gms",
          "totalAmount": 6625,
          "hsCode": "0019.11.00"
        },
        {
          "name": "SpicyPorkSausagesV/P1kg",
          "totalAmount": 11999.96
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "totalAmount": 11999.97
        },
        {
          "name": "CollarBacon400gms",
          "totalAmount": 9099.97
        },
        {
          "name": "BeefBacon200gms",
          "totalAmount": 22749.92
        },
        {
          "name": "CollarBacon100gms",
          "totalAmount": 2400.04
        },
        {
          "name": "KadogoCollarBacon250gms",
          "totalAmount": 22000.56
        },
        {
          "name": "BeefChomaSausage,1kg",
          "totalAmount": 20000.14
        },
        {
          "name": "ChickenSausagesValuePackkg",
          "totalAmount": 29499.96
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "totalAmount": 56300.24
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "totalAmount": 58999.92
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 23000.48
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 406000
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "totalAmount": 979991.2
        }
      ],
      "relevantNumber": "0090973860000000962"
    },
    "response": {},
    "timestamp": "2025-08-30T12:00:11.235Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "creditNote:response",
    "request": {},
    "response": {
      "DateTime": "2025-08-30T15:01:07.000",
      "invoiceExtension": "CREDIT NOTE",
      "relevantNumber": "0090973860000000962",
      "mtn": "0090973860000053309",
      "verificationUrl": "https://itax.kra.go.ke/KRA-Portal/invoiceChk.htm?actionCode=loadPage&invoiceNo=0090973860000053309",
      "messages": "Success",
      "totalAmount": 1739289.76,
      "msn": "KRAMW009202208097386"
    },
    "timestamp": "2025-08-30T12:01:10.598Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "pinVerify",
    "request": {
      "url": "http://100.100.2.185:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T12:01:15.942Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "newInvoice:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 0,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "BeefChipolatas200gms",
          "quantity": 1,
          "unitPrice": 6750.04
        },
        {
          "name": "FCLCaponFrozen1.2-1.5kg-SR",
          "quantity": 1,
          "unitPrice": 12948,
          "hsCode": "0019.11.00"
        },
        {
          "name": "BeefViennas250gms",
          "quantity": 1,
          "unitPrice": 4199.9
        },
        {
          "name": "BeefViennas,500gmsEx-long)",
          "quantity": 1,
          "unitPrice": 7700.08
        },
        {
          "name": "PorkBrawn-Sliced,500gms",
          "quantity": 1,
          "unitPrice": 1275.01
        },
        {
          "name": "BeefBacon1kg",
          "quantity": 1,
          "unitPrice": 9375.01
        },
        {
          "name": "BeefSmokiesBazenga1Kg",
          "quantity": 1,
          "unitPrice": 23249.88
        },
        {
          "name": "Nyamabite,125gms",
          "quantity": 1,
          "unitPrice": 6499.48
        },
        {
          "name": "FreshBeefBurger400gms",
          "quantity": 1,
          "unitPrice": 6625,
          "hsCode": "0019.11.00"
        },
        {
          "name": "ChickenBurger400gms",
          "quantity": 1,
          "unitPrice": 6625,
          "hsCode": "0019.11.00"
        },
        {
          "name": "SpicyPorkSausagesV/P1kg",
          "quantity": 1,
          "unitPrice": 11999.96
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "quantity": 1,
          "unitPrice": 11999.97
        },
        {
          "name": "CollarBacon400gms",
          "quantity": 1,
          "unitPrice": 9099.97
        },
        {
          "name": "BeefBacon200gms",
          "quantity": 1,
          "unitPrice": 22749.92
        },
        {
          "name": "CollarBacon100gms",
          "quantity": 1,
          "unitPrice": 2400.04
        },
        {
          "name": "KadogoCollarBacon250gms",
          "quantity": 1,
          "unitPrice": 22000.56
        },
        {
          "name": "BeefChomaSausage,1kg",
          "quantity": 1,
          "unitPrice": 20000.14
        },
        {
          "name": "ChickenSausagesValuePackkg",
          "quantity": 1,
          "unitPrice": 29499.96
        },
        {
          "name": "ValuePackPorkSausages1kg",
          "quantity": 1,
          "unitPrice": 56300.24
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "quantity": 1,
          "unitPrice": 58999.92
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "quantity": 1,
          "unitPrice": 23000.48
        },
        {
          "name": "BeefSausageCatering1Kg",
          "quantity": 1,
          "unitPrice": 406000
        },
        {
          "name": "BeefSmokiesLabless1Kg",
          "quantity": 1,
          "unitPrice": 979991.2
        }
      ],
      "lines": [
        {
          "lineType": "Text",
          "alignment": "boldcenter",
          "format": "Bold",
          "value": "Thanksforyourbusiness!"
        }
      ],
      "payment": [
        {
          "amount": 1739290,
          "paymentType": "CASH"
        }
      ],
      "TraderSystemInvoiceNumber": "IN00165820",
      "buyer": {
        "buyerName": "Able God Wholesalers",
        "pinOfBuyer": "P051612941B"
      }
    },
    "response": {},
    "timestamp": "2025-08-30T12:01:15.945Z"
  },
  {
    "invoiceNo": "IN00165820",
    "action": "newInvoice:response",
    "request": {},
    "response": {
      "error": "read ECONNRESET"
    },
    "timestamp": "2025-08-30T12:01:16.527Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "pinVerify",
    "request": {
      "url": "http://100.100.2.185:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T12:01:18.445Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "transaction",
    "request": {
      "url": "http://100.100.2.185:8086/api/v3/transactions/0090973860000039305"
    },
    "response": {
      "messages": "Success",
      "items": [
        {
          "name": "MeatyBeefSausages400gms",
          "totalAmount": 1011.74,
          "quantity": 1
        },
        {
          "name": "KadogoCollarBacon250gms",
          "totalAmount": 1187.5,
          "quantity": 1
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 807.47,
          "quantity": 1
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "totalAmount": 3158.8,
          "quantity": 1
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "totalAmount": 665.03,
          "quantity": 1
        },
        {
          "name": "SmokedMiniBites250gms",
          "totalAmount": 541.48,
          "quantity": 1
        },
        {
          "name": "EazyPeelSausages,60gms",
          "totalAmount": 190.01,
          "quantity": 1
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 760.03,
          "quantity": 1
        },
        {
          "name": "SpicyBeefSausages400gms",
          "totalAmount": 1686.24,
          "quantity": 1
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "totalAmount": 1895.28,
          "quantity": 1
        },
        {
          "name": "SpicyPorkSausages400gms",
          "totalAmount": 1686.23,
          "quantity": 1
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "totalAmount": 4400,
          "quantity": 1
        },
        {
          "name": "24PackBeefSmokies1Kg",
          "totalAmount": 40799.52,
          "quantity": 1
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 1300,
          "quantity": 1
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "totalAmount": 1567.5,
          "quantity": 1
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 50160.26,
          "quantity": 1
        }
      ]
    },
    "timestamp": "2025-08-30T12:01:38.181Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "validation",
    "request": {
      "step": "amountMatch",
      "totalAmount": 111817.09,
      "invoiceAmount": 0
    },
    "response": {
      "ok": true
    },
    "timestamp": "2025-08-30T12:01:38.182Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "creditNote:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 1,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "MeatyBeefSausages400gms",
          "totalAmount": 1011.74
        },
        {
          "name": "KadogoCollarBacon250gms",
          "totalAmount": 1187.5
        },
        {
          "name": "PorkChipolatas200gms",
          "totalAmount": 807.47
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "totalAmount": 3158.8
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "totalAmount": 665.03
        },
        {
          "name": "SmokedMiniBites250gms",
          "totalAmount": 541.48
        },
        {
          "name": "EazyPeelSausages,60gms",
          "totalAmount": 190.01
        },
        {
          "name": "Nyamabite,125gms",
          "totalAmount": 760.03
        },
        {
          "name": "SpicyBeefSausages400gms",
          "totalAmount": 1686.24
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "totalAmount": 1895.28
        },
        {
          "name": "SpicyPorkSausages400gms",
          "totalAmount": 1686.23
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "totalAmount": 4400
        },
        {
          "name": "24PackBeefSmokies1Kg",
          "totalAmount": 40799.52
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "totalAmount": 1300
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "totalAmount": 1567.5
        },
        {
          "name": "BeefSausageCatering1Kg",
          "totalAmount": 50160.26
        }
      ],
      "relevantNumber": "0090973860000039305"
    },
    "response": {},
    "timestamp": "2025-08-30T12:01:38.184Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "creditNote:response",
    "request": {},
    "response": {
      "DateTime": "2025-08-30T15:01:55.000",
      "invoiceExtension": "CREDIT NOTE",
      "relevantNumber": "0090973860000039305",
      "mtn": "0090973860000053310",
      "verificationUrl": "https://itax.kra.go.ke/KRA-Portal/invoiceChk.htm?actionCode=loadPage&invoiceNo=0090973860000053310",
      "messages": "Success",
      "totalAmount": 111817.09,
      "msn": "KRAMW009202208097386"
    },
    "timestamp": "2025-08-30T12:01:58.878Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "pinVerify",
    "request": {
      "url": "http://100.100.2.185:8086/api/v3/pin",
      "body": "0000"
    },
    "response": "0100",
    "timestamp": "2025-08-30T12:02:03.837Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "newInvoice:request",
    "request": {
      "invoiceType": 0,
      "transactionType": 0,
      "cashier": "SYSTEM",
      "items": [
        {
          "name": "MeatyBeefSausages400gms",
          "quantity": 1,
          "unitPrice": 1011.74
        },
        {
          "name": "KadogoCollarBacon250gms",
          "quantity": 1,
          "unitPrice": 1187.5
        },
        {
          "name": "PorkChipolatas200gms",
          "quantity": 1,
          "unitPrice": 807.47
        },
        {
          "name": "ValuePackBeefSausages1kg",
          "quantity": 1,
          "unitPrice": 3158.8
        },
        {
          "name": "BeefBrawn-Sliced,200gms",
          "quantity": 1,
          "unitPrice": 665.03
        },
        {
          "name": "SmokedMiniBites250gms",
          "quantity": 1,
          "unitPrice": 541.48
        },
        {
          "name": "EazyPeelSausages,60gms",
          "quantity": 1,
          "unitPrice": 190.01
        },
        {
          "name": "Nyamabite,125gms",
          "quantity": 1,
          "unitPrice": 760.03
        },
        {
          "name": "SpicyBeefSausages400gms",
          "quantity": 1,
          "unitPrice": 1686.24
        },
        {
          "name": "SpicyBeefSausagesV/P1kg",
          "quantity": 1,
          "unitPrice": 1895.28
        },
        {
          "name": "SpicyPorkSausages400gms",
          "quantity": 1,
          "unitPrice": 1686.23
        },
        {
          "name": "BeefSmokies,400gmsExlong",
          "quantity": 1,
          "unitPrice": 4400
        },
        {
          "name": "24PackBeefSmokies1Kg",
          "quantity": 1,
          "unitPrice": 40799.52
        },
        {
          "name": "BeefSausages(SafariKadogo)250gms",
          "quantity": 1,
          "unitPrice": 1300
        },
        {
          "name": "BeefSausages(Safari)500gms",
          "quantity": 1,
          "unitPrice": 1567.5
        },
        {
          "name": "BeefSausageCatering1Kg",
          "quantity": 1,
          "unitPrice": 50160.26
        }
      ],
      "lines": [
        {
          "lineType": "Text",
          "alignment": "boldcenter",
          "format": "Bold",
          "value": "Thanksforyourbusiness!"
        }
      ],
      "payment": [
        {
          "amount": 111817,
          "paymentType": "CASH"
        }
      ],
      "TraderSystemInvoiceNumber": "IN00222321",
      "buyer": {
        "buyerName": "Emmanuel (K) Supermarkets Limited",
        "pinOfBuyer": "P051790951L"
      }
    },
    "response": {},
    "timestamp": "2025-08-30T12:02:03.840Z"
  },
  {
    "invoiceNo": "IN00222321",
    "action": "newInvoice:response",
    "request": {},
    "response": {
      "error": "read ECONNRESET"
    },
    "timestamp": "2025-08-30T12:02:04.417Z"
  }
];
