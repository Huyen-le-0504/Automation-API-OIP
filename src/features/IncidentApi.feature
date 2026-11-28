Feature: OIP API INCIDENT

    # incident page
    @incidentwithvalidid
    Scenario: valid request with valid id
        Given I build dynamic headers with:
            | key         | value        |
            | x-tenant-id | {{tenantId}} |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I set path params:
            | key | value                                |
            | id  | 46bac2ab-a287-416c-a843-3253807cd742 |
        When I send "GET" request to "incidentID" on "oip_service" service
        Then The response status should be 200
            And I save response body as "responseBody"

    @incidentwithinvalidid
    Scenario: Invalid request with invalid id
        Given I build dynamic headers with:
            | key         | value        |
            | x-tenant-id | {{tenantId}} |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I set path params:
            | key | value  |
            | id  | 123abb |
        When I send "GET" request to "incidentID" on "oip_service" service
        Then The response status should be 400
            And I save response body as "responseBody"


    @incidentwithinvalidtoken
    Scenario: Invalid request with invalid token
        Given I build dynamic headers with:
            | key         | value        |
            | x-tenant-id | {{tenantId}} |
        Given I am '<token>' authenticated on 'oip_service' service is
            And I set path params:
            | key | value                                |
            | id  | 445f0d1f-0be4-4830-b08b-9e8fa45c689f |
        When I send "GET" request to "incidentID" on "oip_service" service
        Then The response status should be 401
            And I save response body as "responseBody"
        Examples:
            | token         |
            | invalid_token |
            | no_token      |

    @incidentwithvalidtimescale
    Scenario: Valid request with valid time scale
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I build dynamic query params with:
            | key       | value |
            | timeScale | 24h   |
        When I send "GET" request to "incidentHistory" on "oip_service" service
        Then The response status should be 200
            And I save response body as "responseBody"

    @incidentwithinvalidtimescale
    Scenario: Invalid request with invalid time scale
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I build dynamic query params with:
            | key       | value |
            | timeScale | 10h   |
        When I send "GET" request to "incidentHistory" on "oip_service" service
        Then The response status should be 400
            And I save response body as "responseBody"

    @incidentwithvalidstartdatebeforeenddate
    Scenario: Valid request with valid start date before end date
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I build dynamic query params with:
            | key       | value      |
            | startDate | 2026-05-01 |
            | endDate   | 2026-05-12 |
        When I send "GET" request to "incidentHistory" on "oip_service" service
        Then The response status should be 200
            And I save response body as "responseBody"

    @incidentwithvalidstartdateafterenddate
    Scenario: Invalid request with valid start date after end date
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I build dynamic query params with:
            | key       | value      |
            | startDate | 2026-05-14 |
            | endDate   | 2026-05-10 |
        When I send "GET" request to "incidentHistory" on "oip_service" service
        Then The response status should be 400
            And I save response body as "responseBody"


    # incident detail
    @incidentdetailwithvalidid
    Scenario: Valid request with valid id
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I set path params:
            | key | value                                |
            | id  | 1773b88b-f635-4c28-94f1-981d5d6444c1 |
        When I send "GET" request to "incidentID" on "oip_service" service
        Then The response status should be 200
            And I save response body as "responseBody"

    @incidentdetailwithinvalidid
    Scenario: Invalid request with invalid id
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I set path params:
            | key | value                   |
            | id  | 1773b88b-f635-4c28-94f1 |
        When I send "GET" request to "incidentID" on "oip_service" service
        Then The response status should be 400
            And I save response body as "responseBody"

    @incidentdetailwithinvalidtenantmarkasresolved
    Scenario: Valid request with valid id but invalid tenant when mark as resolved
        Given I build dynamic headers with:
            | key         | value                   |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9 |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I set path params:
            | key | value                                |
            | id  | 1773b88b-f635-4c28-94f1-981d5d6444c1 |
        When I send "GET" request to "incidentID" on "oip_service" service
        Then The response status should be 403
            And I save response body as "responseBody"

    @incidentdetailwithinvalidid
    Scenario: Invalid request with invalid id
        Given I build dynamic headers with:
            | key         | value                                |
            | x-tenant-id | 4d1c5d95-5895-48b4-b6f9-74dd3dfc20ed |
        Given I am 'valid_token' authenticated on 'oip_service' service is
            And I set path params:
            | key | value                   |
            | id  | 1773b88b-f635-4c28-94f1 |
        When I send "GET" request to "incidentID" on "oip_service" service
        Then The response status should be 400
            And I save response body as "responseBody"



